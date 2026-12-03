import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CapabilitiesSchema, InternalErrorResponse, UnauthorizedResponse } from '../components'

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

export const capabilitiesHandler = new Hono().get(
  '/capabilities',
  describeRoute({
    operationId: 'getCapabilities',
    tags: ['server'],
    summary: 'List implemented capability modules',
    description:
      'The capability modules this server implements. Any valid grant may read it, whatever its scopes.',
    security: [{ bearerAuth: [] }],
    responses: {
      '200': {
        description: 'Implemented modules.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CapabilitiesSchema)) },
        },
      },
      '401': UnauthorizedResponse,
      '500': InternalErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
