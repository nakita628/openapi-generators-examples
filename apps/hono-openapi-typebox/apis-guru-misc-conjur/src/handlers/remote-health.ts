import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const remoteHealthHandler = new Hono().get(
  '/remote_health/:remote',
  describeRoute({
    description:
      'Use the remote_health route to check the health of any Conjur Enterprise Server from any other Conjur Enterprise Server.\nWith this route, you can check master health relative to a follower, or follower health relative\nto a standby, and so on.\n',
    operationId: 'remoteHealth',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
        description: 'The tests were successful',
      },
      '502': { description: 'The tests failed' },
    },
    summary: 'Health info about a given Conjur Enterprise server',
    tags: ['status'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ remote: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
