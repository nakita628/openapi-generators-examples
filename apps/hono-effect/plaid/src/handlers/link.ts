import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  LinkTokenGetRequestSchema,
  LinkTokenCreateRequestSchema,
  LinkOAuthCorrelationIdExchangeRequestSchema,
} from '../components'

export const linkHandler = new Hono()
  .post(
    '/link/token/create',
    sValidator('json', Schema.toStandardSchemaV1(LinkTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/link/token/get',
    sValidator('json', Schema.toStandardSchemaV1(LinkTokenGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/link/oauth/correlation_id/exchange',
    sValidator('json', Schema.toStandardSchemaV1(LinkOAuthCorrelationIdExchangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
