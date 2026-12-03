import { Hono } from 'hono'
import { postCompletePhoneNumberAuthHandler } from '../routes'

export const completePhoneNumberAuthHandler = new Hono().post(
  '/complete_phone_number_auth',
  postCompletePhoneNumberAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
