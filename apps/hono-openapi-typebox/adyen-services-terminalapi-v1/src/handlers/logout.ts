import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LogoutRequestSchema, LogoutResponseSchema } from '../components'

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

export const logoutHandler = new Hono().post(
  '/logout',
  describeRoute({
    description: 'Empty.\nContent of the Logout Request message.',
    summary: 'Logout Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(LogoutResponseSchema)) },
        },
        description:
          'It conveys the result of the Logout.\nContent of the Logout Response message.',
      },
    },
  }),
  validator('json', toStandardSchemaV1(LogoutRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
