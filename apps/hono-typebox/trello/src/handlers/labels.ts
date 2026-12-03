import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TrelloIDSchema, ColorSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String({ default: 'all' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id',
    tbValidator('param', Type.Object({ id: TrelloIDSchema })),
    tbValidator(
      'query',
      Type.Object({ name: Type.Optional(Type.String()), color: Type.Optional(ColorSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/labels/:id', tbValidator('param', Type.Object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/labels/:id/:field',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String(),
        field: Type.Union([Type.Literal('color'), Type.Literal('name')]),
      }),
    ),
    tbValidator('query', Type.Object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels',
    tbValidator(
      'query',
      Type.Object({ name: Type.String(), color: ColorSchema, idBoard: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
