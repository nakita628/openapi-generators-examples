import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TransactionRuleInfoSchema } from '../components'

export const transactionRulesHandler = new Hono()
  .post('/transactionRules', tbValidator('json', TransactionRuleInfoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/transactionRules/:transactionRuleId',
    tbValidator('param', Type.Object({ transactionRuleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactionRules/:transactionRuleId',
    tbValidator('param', Type.Object({ transactionRuleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactionRules/:transactionRuleId',
    tbValidator('param', Type.Object({ transactionRuleId: Type.String() })),
    tbValidator('json', TransactionRuleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
