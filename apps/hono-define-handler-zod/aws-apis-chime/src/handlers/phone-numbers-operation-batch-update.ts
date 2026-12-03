import { Hono } from 'hono'
import { postPhoneNumbersOperationBatchUpdateHandler } from '../routes'

export const phoneNumbersOperationBatchUpdateHandler = new Hono().post(
  '/phone-numbers#operation=batch-update',
  postPhoneNumbersOperationBatchUpdateHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
