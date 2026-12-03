import { Hono } from 'hono'
import { getActionOptInPhoneNumberHandler, postActionOptInPhoneNumberHandler } from '../routes'

export const actionOptInPhoneNumberHandler = new Hono()
  .get(
    '/#Action=OptInPhoneNumber',
    getActionOptInPhoneNumberHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=OptInPhoneNumber',
    postActionOptInPhoneNumberHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
