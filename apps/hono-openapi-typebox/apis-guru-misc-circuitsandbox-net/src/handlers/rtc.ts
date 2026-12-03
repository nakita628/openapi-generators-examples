import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LabelSchema } from '../components'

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

export const rtcHandler = new Hono().get(
  '/rtc/sessions',
  describeRoute({
    description: 'Gets a list of active RTCsessions\nOauthScopes: CALLS',
    operationId: 'getActiveSessions',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(LabelSchema)) } },
        description: 'The list of active RTCsessions was returned',
      },
      '401': { description: 'The authentication was not successful' },
      '500': {
        description:
          'The server encountered an internal error and the operation could not be completed.',
      },
      '503': { description: 'The server is currently unable to receive requests.' },
    },
    security: [{ oauth: ['ALL', 'CALLS'] }],
    summary: 'Gets a list of active sessions',
    tags: ['RTC'],
  }),
  (c) => { throw new Error('Not implemented') },
)
