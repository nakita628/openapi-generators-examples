import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrelloIDSchema, ColorSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ fields: z.string().default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ name: z.string().exactOptional(), color: ColorSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/labels/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/labels/:id/:field',
    sValidator('param', z.object({ id: z.string(), field: z.enum(['color', 'name']) })),
    sValidator('query', z.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels',
    sValidator('query', z.object({ name: z.string(), color: ColorSchema, idBoard: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
