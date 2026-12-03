import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  BulkTransactionsSchema,
  PatchMonthCategoryWrapperSchema,
  PatchTransactionsWrapperSchema,
  PostAccountWrapperSchema,
  PostTransactionsWrapperSchema,
  PutTransactionWrapperSchema,
} from '../components'

export const budgetsHandler = new Hono()
  .get(
    '/budgets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_accounts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/accounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PostAccountWrapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budget_id: Schema.String,
          account_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/accounts/:account_id/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, account_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['uncategorized', 'unapproved'])),
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, category_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/categories/:category_id/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, category_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['uncategorized', 'unapproved'])),
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budget_id: Schema.String,
          month: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budget_id: Schema.String,
          month: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          category_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/months/:month/categories/:category_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          budget_id: Schema.String,
          month: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          category_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchMonthCategoryWrapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payee_locations/:payee_location_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, payee_location_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, payee_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/payee_locations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, payee_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/payees/:payee_id/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, payee_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['uncategorized', 'unapproved'])),
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/scheduled_transactions/:scheduled_transaction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, scheduled_transaction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['uncategorized', 'unapproved'])),
          last_knowledge_of_server: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PostTransactionsWrapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/budgets/:budget_id/transactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchTransactionsWrapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/bulk',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BulkTransactionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/budgets/:budget_id/transactions/import',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ budget_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PutTransactionWrapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/budgets/:budget_id/transactions/:transaction_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ budget_id: Schema.String, transaction_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
