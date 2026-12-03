import { Hono } from 'hono'
import {
  postTransactionRulesHandler,
  getTransactionRulesTransactionRuleIdHandler,
  deleteTransactionRulesTransactionRuleIdHandler,
  patchTransactionRulesTransactionRuleIdHandler,
} from '../routes'

export const transactionRulesHandler = new Hono()
  .post(
    '/transactionRules',
    postTransactionRulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transactionRules/:transactionRuleId',
    getTransactionRulesTransactionRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/transactionRules/:transactionRuleId',
    deleteTransactionRulesTransactionRuleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/transactionRules/:transactionRuleId',
    patchTransactionRulesTransactionRuleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
