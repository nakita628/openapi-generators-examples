import { Hono } from 'hono'
import {
  getActionReorderReceiptRuleSetHandler,
  postActionReorderReceiptRuleSetHandler,
} from '../routes'

export const actionReorderReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=ReorderReceiptRuleSet',
    getActionReorderReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReorderReceiptRuleSet',
    postActionReorderReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
