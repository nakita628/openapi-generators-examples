import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BookmarkIdSchema, ListIdSchema, CursorSchema } from '../components'

export const listsHandler = new Hono()
  .get('/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/lists',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 100 }),
        description: Type.Optional(Type.String({ minLength: 0, maxLength: 500 })),
        icon: Type.String(),
        type: Type.Optional(
          Type.Union([Type.Literal('manual'), Type.Literal('smart')], { default: 'manual' }),
        ),
        query: Type.Optional(Type.String({ minLength: 1 })),
        parentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lists/:listId', tbValidator('param', Type.Object({ listId: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/lists/:listId', tbValidator('param', Type.Object({ listId: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/lists/:listId',
    tbValidator('param', Type.Object({ listId: ListIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        description: Type.Optional(
          Type.Union([Type.String({ minLength: 0, maxLength: 500 }), Type.Null()]),
        ),
        icon: Type.Optional(Type.String()),
        parentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        query: Type.Optional(Type.String({ minLength: 1 })),
        public: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:listId/bookmarks',
    tbValidator('param', Type.Object({ listId: ListIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            description: "Sort order by creation date. Defaults to 'desc'.",
            default: 'desc',
          }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(CursorSchema),
        includeContent: Type.Optional(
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
  .put(
    '/lists/:listId/bookmarks/:bookmarkId',
    tbValidator('param', Type.Object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:listId/bookmarks/:bookmarkId',
    tbValidator('param', Type.Object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
