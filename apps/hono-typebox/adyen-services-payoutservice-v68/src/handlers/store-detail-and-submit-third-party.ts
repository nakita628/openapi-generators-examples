import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { StoreDetailAndSubmitRequestSchema } from '../components'

export const storeDetailAndSubmitThirdPartyHandler = new Hono().post(
  '/storeDetailAndSubmitThirdParty',
  tbValidator('json', StoreDetailAndSubmitRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
