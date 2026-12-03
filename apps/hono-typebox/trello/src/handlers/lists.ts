import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TrelloIDSchema } from '../components'

export const listsHandler = new Hono()
  .get(
    '/lists/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ fields: Type.Optional(Type.String({ default: 'name,closed,idBoard,pos' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        closed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        idBoard: Type.Optional(TrelloIDSchema),
        pos: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
          ]),
        ),
        subscribed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/lists',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        idBoard: TrelloIDSchema,
        idListSource: Type.Optional(TrelloIDSchema),
        pos: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:id/archiveAllCards',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:id/moveAllCards',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/closed',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ value: Type.Optional(TrelloIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/idBoard',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/:field',
    tbValidator(
      'param',
      Type.Object({
        id: TrelloIDSchema,
        field: Type.Union([Type.Literal('name'), Type.Literal('pos'), Type.Literal('subscribed')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        value: Type.Optional(
          Type.Union([
            Type.String({ description: 'The new name for the List' }),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Union([Type.Literal('top'), Type.Literal('bottom')], {
              description: 'The new position for the List',
            }),
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id/actions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id/board',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String({ default: 'all' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/lists/:id/cards', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
