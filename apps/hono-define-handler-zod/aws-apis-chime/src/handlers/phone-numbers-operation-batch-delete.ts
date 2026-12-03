import { Hono } from 'hono'
import { postPhoneNumbersOperationBatchDeleteHandler } from '../routes'

export const phoneNumbersOperationBatchDeleteHandler = new Hono().post(
  '/phone-numbers#operation=batch-delete',
  postPhoneNumbersOperationBatchDeleteHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
