import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, GetCouponCollectionSchema, ErrorModelResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(GetCouponCollectionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          sortBy: Type.Optional(
            Type.Union(
              [
                Type.Literal('createdAt'),
                Type.Literal('remainingCoupons'),
                Type.Literal('expirationDate'),
              ],
              { default: 'createdAt' },
            ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String({
                      description: 'The id of the created collection',
                      examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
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
      toStandardSchemaV1(
        Type.Object({
          defaultCoupon: Type.String({
            description: 'Default coupons collection name',
            examples: ['Winter'],
          }),
          expirationDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
              examples: ['2022-01-02T00:00:00Z'],
            }),
          ),
          name: Type.String({
            description: 'Name of the coupons collection',
            examples: ['10%OFF'],
          }),
          remainingCouponsAlert: Type.Optional(
            Type.Integer({
              description:
                'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
              examples: [5],
            }),
          ),
          remainingDaysAlert: Type.Optional(
            Type.Integer({
              description:
                'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
              examples: [5],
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
              schema: resolver(toStandardSchemaV1(GetCouponCollectionSchema)),
            },
          },
          description: 'Coupon collection',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Coupon collection not found',
        },
      },
      summary: 'Get a coupon collection by id',
      description:
        'Retrieve the details of a single coupon collection by its UUID. The response includes the collection name, default coupon value, total and remaining coupon counts, and creation timestamp. Returns a `404` error if no collection matches the provided ID.',
      tags: ['Coupons'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    defaultCoupon: Type.String({
                      description: 'The default coupon of the collection',
                      examples: ['10 OFF'],
                    }),
                    id: Type.String({
                      description: 'The id of the collection',
                      examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
                    }),
                    name: Type.String({
                      description: 'The name of the collection',
                      examples: ['SummerPromotions'],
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          defaultCoupon: Type.Optional(
            Type.String({
              description: 'A default coupon to be used in case there are no coupons left',
              examples: ['10 OFF'],
            }),
          ),
          expirationDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
              examples: ['2024-01-01T00:00:00Z'],
            }),
          ),
          remainingCouponsAlert: Type.Optional(
            Type.Integer({
              description:
                'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
              examples: [5],
            }),
          ),
          remainingDaysAlert: Type.Optional(
            Type.Integer({
              description:
                'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
              examples: [5],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
