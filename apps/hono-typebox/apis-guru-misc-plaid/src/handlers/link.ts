import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  LinkOAuthCorrelationIdExchangeRequestSchema,
  LinkTokenCreateRequestSchema,
  LinkTokenGetRequestSchema,
} from '../components'

export const linkHandler = new Hono()
  .post(
    '/link/oauth/correlation_id/exchange',
    tbValidator('json', LinkOAuthCorrelationIdExchangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/link/token/create', tbValidator('json', LinkTokenCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/link/token/get', tbValidator('json', LinkTokenGetRequestSchema), (c) => { throw new Error('Not implemented') })
