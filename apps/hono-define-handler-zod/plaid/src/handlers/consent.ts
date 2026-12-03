import { Hono } from 'hono'
import { postConsentEventsGetHandler } from '../routes'

export const consentHandler = new Hono().post(
  '/consent/events/get',
  postConsentEventsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
