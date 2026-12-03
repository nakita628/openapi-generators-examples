import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QuoteVersionApproveInputSchema } from '../components'

export const quoteVersionsHandler = new Hono()
  .get('/quote_versions/:lago_id', sValidator('param', type({ lago_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/quote_versions/:lago_id/approve',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    sValidator('json', QuoteVersionApproveInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_versions/:lago_id/void',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quote_versions/:lago_id/clone',
    sValidator('param', type({ lago_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
