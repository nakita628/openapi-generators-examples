import { Hono } from 'hono'
import { getSearchTypePhoneNumbersHandler } from '../routes'

export const searchTypePhoneNumbersHandler = new Hono().get(
  '/search#type=phone-numbers',
  getSearchTypePhoneNumbersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
