import { Hono } from 'hono'
import { postStoreDetailAndSubmitThirdPartyHandler } from '../routes'

export const storeDetailAndSubmitThirdPartyHandler = new Hono().post(
  '/storeDetailAndSubmitThirdParty',
  postStoreDetailAndSubmitThirdPartyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
