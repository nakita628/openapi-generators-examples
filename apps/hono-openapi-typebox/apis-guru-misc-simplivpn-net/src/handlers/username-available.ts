import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EnableUserSchema } from '../components'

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

export const usernameAvailableHandler = new Hono().post(
  '/username-available',
  describeRoute({
    description:
      "This route allows VPN Admin user's to check if a specific username is available before registering an account username. This route can only be called using your api key supplied to you from SimpliVPN.",
    operationId: 'UsernameAvailable',
    responses: { '200': { description: 'Success' } },
    summary: 'UsernameAvailable',
    tags: ['SimpliVPNAPI'],
  }),
  validator('json', toStandardSchemaV1(EnableUserSchema)),
  (c) => { throw new Error('Not implemented') },
)
