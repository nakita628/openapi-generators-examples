import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { StoreDetailAndSubmitRequestSchema } from '../components'

export const storeDetailAndSubmitThirdPartyHandler = new Hono().post(
  '/storeDetailAndSubmitThirdParty',
  sValidator('json', StoreDetailAndSubmitRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
