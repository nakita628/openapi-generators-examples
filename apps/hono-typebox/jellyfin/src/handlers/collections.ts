import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const collectionsHandler = new Hono()
  .post(
    '/Collections',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ids: Type.Optional(Type.Array(Type.String())),
        parentId: Type.Optional(Type.String({ format: 'uuid' })),
        isLocked: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Collections/:collectionId/Items',
    tbValidator('param', Type.Object({ collectionId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ ids: Type.Array(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Collections/:collectionId/Items',
    tbValidator('param', Type.Object({ collectionId: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ ids: Type.Array(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
