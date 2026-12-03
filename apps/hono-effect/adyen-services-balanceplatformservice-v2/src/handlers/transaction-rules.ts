import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TransactionRuleInfoSchema } from '../components'

export const transactionRulesHandler = new Hono()
  .post(
    '/transactionRules',
    sValidator('json', Schema.toStandardSchemaV1(TransactionRuleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionRules/:transactionRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ transactionRuleId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transactionRules/:transactionRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ transactionRuleId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transactionRules/:transactionRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ transactionRuleId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransactionRuleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
