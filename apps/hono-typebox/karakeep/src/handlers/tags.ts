import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagIdSchema, CursorSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    tbValidator(
      'query',
      Type.Object({
        nameContains: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([Type.Literal('name'), Type.Literal('usage'), Type.Literal('relevance')], {
            default: 'usage',
          }),
        ),
        attachedBy: Type.Optional(
          Type.Union([Type.Literal('ai'), Type.Literal('human'), Type.Literal('none')]),
        ),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tags', tbValidator('json', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/tags/:tagId', tbValidator('param', Type.Object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/tags/:tagId', tbValidator('param', Type.Object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tags/:tagId',
    tbValidator('param', Type.Object({ tagId: TagIdSchema })),
    tbValidator('json', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/bookmarks',
    tbValidator('param', Type.Object({ tagId: TagIdSchema })),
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
