import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const collectionsHandler = new Hono()
  .post(
    '/Collections',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(
          Type.Union([Type.String({ description: 'The name of the collection.' }), Type.Null()]),
        ),
        ids: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Item Ids to add to the collection.' }),
            Type.Null(),
          ]),
        ),
        parentId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'Optional. Create the collection within a specific folder.',
            }),
            Type.Null(),
          ]),
        ),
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
    tbValidator(
      'param',
      Type.Object({
        collectionId: Type.String({ format: 'uuid', description: 'The collection id.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(Type.String({ format: 'uuid' }), {
          description: 'Item ids, comma delimited.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Collections/:collectionId/Items',
    tbValidator(
      'param',
      Type.Object({
        collectionId: Type.String({ format: 'uuid', description: 'The collection id.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(Type.String({ format: 'uuid' }), {
          description: 'Item ids, comma delimited.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
