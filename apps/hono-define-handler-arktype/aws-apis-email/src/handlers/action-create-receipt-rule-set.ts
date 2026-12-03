import { Hono } from 'hono'
import {
  getActionCreateReceiptRuleSetHandler,
  postActionCreateReceiptRuleSetHandler,
} from '../routes'

export const actionCreateReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=CreateReceiptRuleSet',
    getActionCreateReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateReceiptRuleSet',
    postActionCreateReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
