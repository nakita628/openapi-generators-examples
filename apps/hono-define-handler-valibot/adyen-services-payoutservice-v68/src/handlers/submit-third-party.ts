import { Hono } from 'hono'
import { postSubmitThirdPartyHandler } from '../routes'

export const submitThirdPartyHandler = new Hono().post(
  '/submitThirdParty',
  postSubmitThirdPartyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
