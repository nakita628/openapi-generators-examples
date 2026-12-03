import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { InviteuserSchema } from '../components'

export const organizationHandler = new Hono()
  .get(
    '/organization/activities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(100n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organization/invited/users', (c) => { throw new Error('Not implemented') })
  .put(
    '/organization/user/invitation/revoke/:email',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/user/invitation/send',
    sValidator('json', Schema.toStandardSchemaV1(InviteuserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organization/user/invitation/:action/:email',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ action: Schema.Literals(['resend', 'cancel']), email: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/user/update/permissions',
    sValidator('json', Schema.toStandardSchemaV1(InviteuserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/user/:email/permissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
