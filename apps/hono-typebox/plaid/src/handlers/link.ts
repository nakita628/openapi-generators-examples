import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  LinkTokenGetRequestSchema,
  LinkTokenCreateRequestSchema,
  LinkOAuthCorrelationIdExchangeRequestSchema,
} from '../components'

export const linkHandler = new Hono()
  .post('/link/token/create', tbValidator('json', LinkTokenCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/link/token/get', tbValidator('json', LinkTokenGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/link/oauth/correlation_id/exchange',
    tbValidator('json', LinkOAuthCorrelationIdExchangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
