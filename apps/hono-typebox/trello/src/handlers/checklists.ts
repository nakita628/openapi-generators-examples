import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TrelloIDSchema } from '../components'

export const checklistsHandler = new Hono()
  .post(
    '/checklists',
    tbValidator(
      'query',
      Type.Object({
        idCard: TrelloIDSchema,
        name: Type.Optional(Type.String({ minLength: 1, maxLength: 16384 })),
        pos: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
        idChecklistSource: Type.Optional(TrelloIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        cards: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('closed'),
              Type.Literal('none'),
              Type.Literal('open'),
              Type.Literal('visible'),
            ],
            { default: 'none' },
          ),
        ),
        checkItems: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'all' }),
        ),
        checkItem_fields: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('name'),
            Type.Literal('nameData'),
            Type.Literal('pos'),
            Type.Literal('state'),
            Type.Literal('type'),
            Type.Literal('due'),
            Type.Literal('dueReminder'),
            Type.Literal('idMember'),
          ]),
        ),
        fields: Type.Optional(Type.String({ default: 'all' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        pos: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/checklists/:id', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/checklists/:id/:field',
    tbValidator(
      'param',
      Type.Object({
        id: TrelloIDSchema,
        field: Type.Union([Type.Literal('name'), Type.Literal('pos')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id/:field',
    tbValidator(
      'param',
      Type.Object({
        id: TrelloIDSchema,
        field: Type.Union([Type.Literal('name'), Type.Literal('pos')]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        value: Type.Union([
          Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
          TrelloIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/board',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('name')], { default: 'all' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/cards',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/checkItems',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'all' }),
        ),
        fields: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('name'),
            Type.Literal('nameData'),
            Type.Literal('pos'),
            Type.Literal('state'),
            Type.Literal('type'),
            Type.Literal('due'),
            Type.Literal('dueReminder'),
            Type.Literal('idMember'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checklists/:id/checkItems',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.String({ minLength: 1, maxLength: 16384 }),
        pos: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { default: 'bottom' },
          ),
        ),
        checked: Type.Optional(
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
        due: Type.Optional(Type.String({ format: 'date' })),
        dueReminder: Type.Optional(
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
            Type.Null(),
          ]),
        ),
        idMember: Type.Optional(TrelloIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/checkItems/:idCheckItem',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('name'),
            Type.Literal('nameData'),
            Type.Literal('pos'),
            Type.Literal('state'),
            Type.Literal('type'),
            Type.Literal('due'),
            Type.Literal('dueReminder'),
            Type.Literal('idMember'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:id/checkItems/:idCheckItem',
    tbValidator('param', Type.Object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
