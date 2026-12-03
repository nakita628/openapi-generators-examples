import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserGroupSchema } from '../components'

export const corporatesHandler = new Hono()
  .get('/corporates/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/corporates/:corporateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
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
    '/corporates/:corporateId/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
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
    '/corporates/:corporateId/user-groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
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
    '/corporates/:corporateId/user-groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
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
