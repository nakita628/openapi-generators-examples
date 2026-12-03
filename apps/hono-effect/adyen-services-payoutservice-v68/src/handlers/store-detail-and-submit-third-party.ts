import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoreDetailAndSubmitRequestSchema } from '../components'

export const storeDetailAndSubmitThirdPartyHandler = new Hono().post(
  '/storeDetailAndSubmitThirdParty',
  sValidator('json', Schema.toStandardSchemaV1(StoreDetailAndSubmitRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
