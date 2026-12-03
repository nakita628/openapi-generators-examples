import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CommonLanguageCombinationDTOSchema,
  CustomFieldsDTOSchema,
  InstructionsDTOSchema,
  PayableCreateDTOSchema,
  PayableDTOSchema,
  ReceivableCreateDTOSchema,
  ReceivableDTOSchema,
  TaskDTOSchema,
} from '../components'

export const quotesHandler = new Hono()
  .get(
    '/quotes/ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(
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
    '/quotes/:quoteId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ embed: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/confirmation/send',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/customFields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/customFields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/dates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/finance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/payables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PayableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          payableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PayableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          payableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/receivables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ReceivableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          receivableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReceivableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          receivableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/instructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/instructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(InstructionsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/languageCombinations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CommonLanguageCombinationDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/tasks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TaskDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
