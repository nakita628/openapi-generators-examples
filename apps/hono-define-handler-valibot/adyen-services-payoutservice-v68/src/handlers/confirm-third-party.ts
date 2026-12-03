import { Hono } from 'hono'
import { postConfirmThirdPartyHandler } from '../routes'

export const confirmThirdPartyHandler = new Hono().post(
  '/confirmThirdParty',
  postConfirmThirdPartyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
