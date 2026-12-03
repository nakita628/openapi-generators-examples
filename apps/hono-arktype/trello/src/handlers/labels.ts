import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TrelloIDSchema, ColorSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'name?': 'string', 'color?': ColorSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/labels/:id', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/labels/:id/:field',
    sValidator('param', type({ id: 'string', field: "'color' | 'name'" })),
    sValidator('query', type({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels',
    sValidator('query', type({ name: 'string', color: ColorSchema, idBoard: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
