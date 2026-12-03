import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorModelSchema, GetCouponCollectionSchema, ErrorModelResponse } from '../components'

export const couponCollectionsHandler = new Hono()
  .get(
    '/couponCollections',
    describeRoute({
      operationId: 'getCouponCollections',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    collections: [
                      {
                        createdAt: '2017-03-12T12:30:00Z',
                        defaultCoupon: '10 OFF',
                        id: '23befbae-1505-47a8-bd27-e30ef739f32c',
                        name: 'Summer',
                        remainingCoupons: 5000,
                        totalCoupons: 10000,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetCouponCollectionSchema)),
            },
          },
          description: 'Coupon collections',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
      },
      summary: 'Get all your coupon collections',
      description:
        'Retrieve a paginated list of all coupon collections in your Brevo account. Results can be sorted by creation date, remaining coupons count, or expiration date, in ascending or descending order. Pagination defaults to 50 collections per page (maximum 100).',
      tags: ['Coupons'],
    }),
    validator(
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
    describeRoute({
      operationId: 'createCouponCollection',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String.check(Schema.isUUID(4)).annotate({
                      description: 'The id of the created collection',
                      jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Coupon collection created',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
      },
      summary: 'Create а coupon collection',
      description:
        'Create a new coupon collection with a name and a default coupon value. You can optionally set an expiration date in RFC3339 format and configure alert thresholds to receive email notifications when remaining coupons or remaining days before expiration fall below a specified number. The collection ID is auto-generated as a UUID and returned in the response.',
      tags: ['Coupons'],
    }),
    validator(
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
    describeRoute({
      operationId: 'getCouponCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      createdAt: '2017-03-12T12:30:00Z',
                      defaultCoupon: '10 OFF',
                      id: '23befbae-1505-47a8-bd27-e30ef739f32c',
                      name: 'Summer',
                      remainingCoupons: 5000,
                      totalCoupons: 10000,
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetCouponCollectionSchema)),
            },
          },
          description: 'Coupon collection',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Coupon collection not found',
        },
      },
      summary: 'Get a coupon collection by id',
      description:
        'Retrieve the details of a single coupon collection by its UUID. The response includes the collection name, default coupon value, total and remaining coupon counts, and creation timestamp. Returns a `404` error if no collection matches the provided ID.',
      tags: ['Coupons'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID(4)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/couponCollections/:id',
    describeRoute({
      operationId: 'updateCouponCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    defaultCoupon: Schema.String.annotate({
                      description: 'The default coupon of the collection',
                      jsonSchemaExamples: ['10 OFF'],
                    }),
                    id: Schema.String.check(Schema.isUUID(4)).annotate({
                      description: 'The id of the collection',
                      jsonSchemaExamples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                    }),
                    name: Schema.String.annotate({
                      description: 'The name of the collection',
                      jsonSchemaExamples: ['SummerPromotions'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Coupon collection updated',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
      },
      summary: 'Update a coupon collection by id',
      description:
        'Update an existing coupon collection by its UUID. You can modify the default coupon value, set or remove the expiration date (pass `null` to remove), and configure or disable alert thresholds for remaining coupons or remaining days. Only the fields included in the request body are updated; omitted fields remain unchanged.',
      tags: ['Coupons'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID(4)) })),
    ),
    validator(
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
