import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v3Handler = new Hono().get(
  '/v3/accounts/:ican/transactions',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ican: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The ican of the account to retrieve' }),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'The number of records to return. Defaults to 10 - max is 200.',
          }),
        ),
        dateRangeFrom: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range start date.',
          }),
        ),
        dateRangeTo: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range end date.',
          }),
        ),
        startAfter: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
