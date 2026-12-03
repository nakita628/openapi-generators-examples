import { Hono } from 'hono'
import { getNumberLookupPhoneNumberHandler } from '../routes'

export const numberLookupHandler = new Hono().get(
  '/number_lookup/:phone_number',
  getNumberLookupPhoneNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
