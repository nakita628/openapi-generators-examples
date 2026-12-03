import { Hono } from 'hono'
import {
  getActionCreateReceiptFilterHandler,
  postActionCreateReceiptFilterHandler,
} from '../routes'

export const actionCreateReceiptFilterHandler = new Hono()
  .get(
    '/#Action=CreateReceiptFilter',
    getActionCreateReceiptFilterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateReceiptFilter',
    postActionCreateReceiptFilterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
