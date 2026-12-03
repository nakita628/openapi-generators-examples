import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const sessionHandler = new Hono()
  .get(
    '/session/create/:name',
    describeRoute({
      description:
        'Create a session key to keep search context. The session is attached to a name. After the session is created, the header `hashlookup_session` can be set to the session name.',
      operationId: 'get_session_create',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Expecting a name for the session' },
        '500': { description: 'Session feature is not enabled' },
      },
      tags: ['default'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/session/get/:name',
    describeRoute({
      description: 'Return set of matching and non-matching hashes from a session.',
      operationId: 'get_session_matches',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Expecting a name for the session' },
        '500': { description: 'Session feature is not enabled' },
      },
      tags: ['default'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
