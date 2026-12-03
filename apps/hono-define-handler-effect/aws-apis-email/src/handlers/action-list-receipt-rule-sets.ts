import { Hono } from 'hono'
import {
  getActionListReceiptRuleSetsHandler,
  postActionListReceiptRuleSetsHandler,
} from '../routes'

export const actionListReceiptRuleSetsHandler = new Hono()
  .get(
    '/#Action=ListReceiptRuleSets',
    getActionListReceiptRuleSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListReceiptRuleSets',
    postActionListReceiptRuleSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
