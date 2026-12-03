import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CustomFieldDTOSchema, CustomFieldsDTOSchema, UserDTOSchema } from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .get('/users/me', (c) => { throw new Error('Not implemented') })
  .get('/users/me/timeZone', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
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
    '/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/customFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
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
    '/users/:userId/customFields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/customFields/:customFieldKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          customFieldKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/customFields/:customFieldKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          customFieldKey: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId/password',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newPassword: Schema.optionalKey(Schema.String.annotate({ description: 'new password' })),
          oldPassword: Schema.optionalKey(Schema.String.annotate({ description: 'old password' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
