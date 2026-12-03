import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const couponCollectionsHandler = new Hono()
  .get(
    '/couponCollections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(100n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          sortBy: Schema.Literals(['createdAt', 'remainingCoupons', 'expirationDate']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('createdAt')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/couponCollections',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          defaultCoupon: Schema.String.annotate({
            description: 'Default coupons collection name',
            jsonSchemaExamples: ['Winter'],
          }),
          expirationDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
              jsonSchemaExamples: ['2022-01-02T00:00:00Z'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of the coupons collection',
            jsonSchemaExamples: ['10%OFF'],
          }),
          remainingCouponsAlert: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
              jsonSchemaExamples: [5],
            }),
          ),
          remainingDaysAlert: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
              jsonSchemaExamples: [5],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/couponCollections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID(4)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/couponCollections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID(4)) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          defaultCoupon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A default coupon to be used in case there are no coupons left',
              jsonSchemaExamples: ['10 OFF'],
            }),
          ),
          expirationDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
              jsonSchemaExamples: ['2024-01-01T00:00:00Z'],
            }),
          ),
          remainingCouponsAlert: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
              jsonSchemaExamples: [5],
            }),
          ),
          remainingDaysAlert: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
              jsonSchemaExamples: [5],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
