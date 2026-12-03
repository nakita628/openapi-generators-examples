import { Hono } from 'hono'
import {
  getActionDeleteReceiptRuleSetHandler,
  postActionDeleteReceiptRuleSetHandler,
} from '../routes'

export const actionDeleteReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=DeleteReceiptRuleSet',
    getActionDeleteReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteReceiptRuleSet',
    postActionDeleteReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
