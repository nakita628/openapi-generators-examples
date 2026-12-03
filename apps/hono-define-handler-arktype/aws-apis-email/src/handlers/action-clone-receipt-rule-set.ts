import { Hono } from 'hono'
import {
  getActionCloneReceiptRuleSetHandler,
  postActionCloneReceiptRuleSetHandler,
} from '../routes'

export const actionCloneReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=CloneReceiptRuleSet',
    getActionCloneReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CloneReceiptRuleSet',
    postActionCloneReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
