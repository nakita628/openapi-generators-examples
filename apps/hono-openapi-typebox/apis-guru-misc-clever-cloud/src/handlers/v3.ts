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

export const v3Handler = new Hono()
  .get(
    '/v3/logs/:appId',
    describeRoute({
      description: 'Fetch the logs for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/drains',
    describeRoute({
      description: 'Fetch the logs drains for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/logs/:appId/drains',
    describeRoute({
      description: 'Add a log drain for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Fetch the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Delete the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-chunked',
    describeRoute({
      description: 'Retrieve logs as they come through a chunked, never-ending response',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-socket',
    describeRoute({
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
