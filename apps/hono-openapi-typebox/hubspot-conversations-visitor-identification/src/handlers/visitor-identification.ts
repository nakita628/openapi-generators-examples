import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdentificationTokenGenerationRequestSchema,
  IdentificationTokenResponseSchema,
  ErrorResponse,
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

export const visitorIdentificationHandler = new Hono().post(
  '/visitor-identification/2026-09/tokens/create',
  describeRoute({
    tags: ['Basic'],
    summary: 'Generate visitor token',
    description:
      'Generate an identification token for a website visitor who has been authenticated using your own system. An identification token returned from this API can be used to pass information about your already-authenticated visitor to the chat widget, so that it treats the visitor as a known contact. This allows support agents to recognize and assist the visitor more effectively.',
    operationId: 'post-/visitor-identification/2026-09/tokens/create_generateToken',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IdentificationTokenResponseSchema)),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [{ oauth2: ['conversations.visitor_identification.tokens.create'] }],
  }),
  validator('json', toStandardSchemaV1(IdentificationTokenGenerationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
