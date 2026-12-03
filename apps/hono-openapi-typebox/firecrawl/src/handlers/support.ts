import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SupportAskRequestSchema,
  SupportAskResponseSchema,
  SupportProxyErrorResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const supportHandler = new Hono().post(
  '/support/ask',
  describeRoute({
    summary: 'Ask the Firecrawl support agent',
    description: 'Diagnose Firecrawl job, account, and API usage issues with an AI support agent.',
    operationId: 'askSupportAgent',
    tags: ['Support'],
    security: [{ bearerAuth: [] }],
    responses: {
      '200': {
        description: 'Support agent answer',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SupportAskResponseSchema)) },
        },
      },
      '400': {
        description: 'Invalid request',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SupportProxyErrorResponseSchema)),
          },
        },
      },
      '401': {
        description: 'Missing or invalid bearer token',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SupportProxyErrorResponseSchema)),
          },
        },
      },
      '503': {
        description: 'Support agent unavailable',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SupportProxyErrorResponseSchema)),
          },
        },
      },
      '504': {
        description: 'Support agent timeout',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SupportProxyErrorResponseSchema)),
          },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(SupportAskRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
