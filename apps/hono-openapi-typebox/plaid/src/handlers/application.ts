import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  ApplicationGetRequestSchema,
  ApplicationGetResponseSchema,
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

export const applicationHandler = new Hono().post(
  '/application/get',
  describeRoute({
    tags: ['plaid'],
    summary: 'Retrieve information about a Plaid application',
    operationId: 'applicationGet',
    description:
      'Allows financial institutions to retrieve information about Plaid clients for the purpose of building control-tower experiences',
    responses: {
      '200': {
        description: 'success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApplicationGetResponseSchema)),
          },
        },
      },
      default: {
        description: 'Error response.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) } },
      },
    },
  }),
  validator('json', toStandardSchemaV1(ApplicationGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
