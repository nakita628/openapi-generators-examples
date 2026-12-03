import { Hono } from 'hono'
import { postCallPhoneNumberAuthHandler } from '../routes'

export const callPhoneNumberAuthHandler = new Hono().post(
  '/call_phone_number_auth',
  postCallPhoneNumberAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
