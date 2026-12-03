import { Hono } from 'hono'
import {
  getActionDeleteReceiptFilterHandler,
  postActionDeleteReceiptFilterHandler,
} from '../routes'

export const actionDeleteReceiptFilterHandler = new Hono()
  .get(
    '/#Action=DeleteReceiptFilter',
    getActionDeleteReceiptFilterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteReceiptFilter',
    postActionDeleteReceiptFilterHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
