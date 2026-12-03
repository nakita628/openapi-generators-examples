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

export const notificationsHandler = new Hono()
  .get(
    '/notifications/emailhooks/:ownerId',
    describeRoute({
      description: 'list created e-mail hooks',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/emailhooks/:ownerId',
    describeRoute({
      description: 'create a hook for e-mail notifications',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/emailhooks/:ownerId/:id',
    describeRoute({
      description: 'edit an e-mail hook',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/emailhooks/:ownerId/:id',
    describeRoute({
      description: 'delete an e-mail hook',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/info/events',
    describeRoute({
      description: 'list available events',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'events'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/info/webhookformats',
    describeRoute({
      description: 'list available webhook formats',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/webhooks/:ownerId',
    describeRoute({
      description: 'list created hooks',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/webhooks/:ownerId',
    describeRoute({
      description: 'create a hook for notifications',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/webhooks/:ownerId/:id',
    describeRoute({
      description: 'edit a hook',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/webhooks/:ownerId/:id',
    describeRoute({
      description: 'delete a hook',
      responses: { default: { description: '<No description>' } },
      tags: ['all'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownerId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
