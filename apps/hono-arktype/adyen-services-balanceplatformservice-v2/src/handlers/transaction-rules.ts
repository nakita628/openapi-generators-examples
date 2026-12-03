import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TransactionRuleInfoSchema } from '../components'

export const transactionRulesHandler = new Hono()
  .post('/transactionRules', sValidator('json', TransactionRuleInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/transactionRules/:transactionRuleId',
    sValidator('param', type({ transactionRuleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactionRules/:transactionRuleId',
    sValidator('param', type({ transactionRuleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactionRules/:transactionRuleId',
    sValidator('param', type({ transactionRuleId: 'string' })),
    sValidator('json', TransactionRuleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
