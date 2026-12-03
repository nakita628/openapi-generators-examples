import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listHandler = new Hono()
  .get(
    '/list/:list_id',
    sValidator('param', z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/articles',
    sValidator('param', z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/list/:list_id/responses',
    sValidator('param', z.object({ list_id: z.string().meta({ examples: ['38f9e0f9bea6'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
