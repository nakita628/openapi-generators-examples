import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TrelloIDSchema, ColorSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(v.string(), 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.partial(v.object({ name: v.string(), color: ColorSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/labels/:id', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/labels/:id/:field',
    sValidator('param', v.object({ id: v.string(), field: v.picklist(['color', 'name']) })),
    sValidator('query', v.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels',
    sValidator('query', v.object({ name: v.string(), color: ColorSchema, idBoard: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
