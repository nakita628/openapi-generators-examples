import { Hono } from 'hono'
import { postStartPhoneNumberAuthHandler } from '../routes'

export const startPhoneNumberAuthHandler = new Hono().post(
  '/start_phone_number_auth',
  postStartPhoneNumberAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
