import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateSearchRequestSchema } from '../components'

export const enginesHandler = new Hono()
  .get('/engines', (c) => { throw new Error('Not implemented') })
  .get(
    '/engines/:engine_id',
    sValidator('param', z.object({ engine_id: z.string().meta({ examples: ['davinci'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/engines/:engine_id/search',
    sValidator('param', z.object({ engine_id: z.string().meta({ examples: ['davinci'] }) })),
    sValidator('json', CreateSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
