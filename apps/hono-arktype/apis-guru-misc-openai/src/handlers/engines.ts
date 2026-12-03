import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSearchRequestSchema } from '../components'

export const enginesHandler = new Hono()
  .get('/engines', (c) => { throw new Error('Not implemented') })
  .get('/engines/:engine_id', sValidator('param', type({ engine_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/engines/:engine_id/search',
    sValidator('param', type({ engine_id: 'string' })),
    sValidator('json', CreateSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
