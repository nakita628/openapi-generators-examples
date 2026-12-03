import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const reportsHandler = new Hono()
  .post('/reports/export/xml', (c) => { throw new Error('Not implemented') })
  .post('/reports/import/xml', (c) => { throw new Error('Not implemented') })
  .delete(
    '/reports/:reportId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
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
    '/reports/:reportId/duplicate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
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
  .put(
    '/reports/:reportId/preferred',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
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
    '/reports/:reportId/result/csv',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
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
    '/reports/:reportId/result/printerFriendly',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportId: Schema.BigIntFromString.check(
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
