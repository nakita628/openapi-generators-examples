import { Hono } from 'hono'
import { postSendVenueHandler } from '../routes'

export const sendVenueHandler = new Hono().post(
  '/sendVenue',
  postSendVenueHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
