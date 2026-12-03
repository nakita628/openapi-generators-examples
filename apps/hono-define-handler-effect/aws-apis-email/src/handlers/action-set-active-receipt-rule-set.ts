import { Hono } from 'hono'
import {
  getActionSetActiveReceiptRuleSetHandler,
  postActionSetActiveReceiptRuleSetHandler,
} from '../routes'

export const actionSetActiveReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=SetActiveReceiptRuleSet',
    getActionSetActiveReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetActiveReceiptRuleSet',
    postActionSetActiveReceiptRuleSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
