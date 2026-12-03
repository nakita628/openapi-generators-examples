import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, ErrorModelResponse } from '../components'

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

export const couponsHandler = new Hono().post(
  '/coupons',
  describeRoute({
    operationId: 'createCoupons',
    responses: {
      '204': { content: {}, description: 'Coupons creation in progress' },
      '400': ErrorModelResponse,
      '401': ErrorModelResponse,
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
        description: 'Coupon collection not found',
      },
    },
    summary: 'Create coupons for a coupon collection',
    description:
      'Add coupons to an existing coupon collection. The `coupons` array must contain between 1 and 10,000 unique coupon code strings, all associated with the specified `collectionId`. Coupon creation is processed asynchronously and a `204` status is returned immediately upon acceptance. Returns a `404` error if the specified coupon collection does not exist.',
    tags: ['Coupons'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        collectionId: Type.String({
          description: 'The id of the coupon collection for which the coupons will be created',
          examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
        }),
        coupons: Type.Array(
          Type.String({ description: 'Name of the coupon', examples: ['Uf12AF'] }),
          { minItems: 1, maxItems: 10000, uniqueItems: true },
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
