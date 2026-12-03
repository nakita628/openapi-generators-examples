import { Hono } from 'hono'
import { postDeclineThirdPartyHandler } from '../routes'

export const declineThirdPartyHandler = new Hono().post(
  '/declineThirdParty',
  postDeclineThirdPartyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
