import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  LinkOAuthCorrelationIdExchangeRequestSchema,
  LinkTokenCreateRequestSchema,
  LinkTokenGetRequestSchema,
} from '../components'

export const linkHandler = new Hono()
  .post(
    '/link/oauth/correlation_id/exchange',
    sValidator('json', LinkOAuthCorrelationIdExchangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/link/token/create', sValidator('json', LinkTokenCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/link/token/get', sValidator('json', LinkTokenGetRequestSchema), (c) => { throw new Error('Not implemented') })
