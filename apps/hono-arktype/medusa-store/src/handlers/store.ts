import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SearchOptionsSchema,
  SearchPaginationSchema,
  StoreAcceptOrderTransferSchema,
  StoreAddCartShippingMethodsBaseSchema,
  StoreAddGiftCardToCartSchema,
  StoreAddStoreCreditsToCartSchema,
  StoreCartAddPromotionSchema,
  StoreCartRemovePromotionSchema,
  StoreClaimStoreCreditAccountParamsSchema,
  StoreCreateCartSchema,
  StoreCreateCustomerSchema,
  StoreCreateCustomerAddressSchema,
  StoreCreatePaymentCollectionSchema,
  StoreCreateReturnSchema,
  StoreDeclineOrderTransferSchema,
  StoreInitializePaymentSessionSchema,
  StoreRemoveGiftCardFromCartSchema,
  StoreRequestOrderTransferSchema,
  StoreUpdateCustomerSchema,
  StoreUpdateCustomerAddressSchema,
  StoreUpdatePaymentSessionSchema,
  UpdateCartDataSchema,
} from '../components'

export const storeHandler = new Hono()
  .post(
    '/store/carts',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator(
      'json',
      type(StoreCreateCartSchema)
        .and(
          type({
            'additional_data?': type({}).describe(
              'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            ),
          }).describe("The cart's details."),
        )
        .describe("The cart's details."),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/carts/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator(
      'json',
      type(UpdateCartDataSchema)
        .and(
          type({
            'additional_data?': type({}).describe(
              'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            ),
          }).describe('The properties to update in the cart item.'),
        )
        .describe('The properties to update in the cart item.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/complete',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/customer',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator(
      'json',
      type({
        'additional_data?': type({}).describe(
          'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
        ),
      }).describe('Optional additional data to pass to the underlying workflow.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/gift-cards',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string' })),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreAddGiftCardToCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/gift-cards',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string' })),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreRemoveGiftCardFromCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          variant_id: type('string').describe(
            'The ID of the product variant to add as a line item.',
          ),
          quantity: type('number').describe("The item's quantity."),
          'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
        }).describe('The details of the line item to add.'),
      )
        .and(
          type({
            'additional_data?': type({}).describe(
              'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            ),
          }).describe('The details of the line item to add.'),
        )
        .describe('The details of the line item to add.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items/:line_id',
    sValidator('param', type({ id: 'string', line_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          quantity: type('number').describe("The item's quantity."),
          'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
        }).describe('The details to update in the line item.'),
      )
        .and(
          type({
            'additional_data?': type({}).describe(
              'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            ),
          }).describe('The details to update in the line item.'),
        )
        .describe('The details to update in the line item.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/line-items/:line_id',
    sValidator('param', type({ id: 'string', line_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/promotions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreCartAddPromotionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/promotions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreCartRemovePromotionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/shipping-methods',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator(
      'json',
      type(
        type(StoreAddCartShippingMethodsBaseSchema).and(
          type({
            'additional_data?': type({}).describe(
              'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            ),
          }).describe("The shipping method's details."),
        ),
      )
        .or(
          type(
            type(StoreAddCartShippingMethodsBaseSchema)
              .array()
              .describe('An array of shipping methods to add to the cart.'),
          ).and(
            type({
              'additional_data?': type({}).describe(
                'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              ),
            }).describe("The shipping method's details."),
          ),
        )
        .describe("The shipping method's details."),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/store-credits',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string' })),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreAddStoreCreditsToCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/taxes',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'title?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a collection's title."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A title.')).array(),
              )
              .describe('Filter by collection titles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the collection's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the collection's update date."),
        'handle?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a collection's handle."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A handle.')).array(),
              )
              .describe('Filter by collection handles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'q?': type('string').describe(
          "Search term to filter the collection's searchable properties.",
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a collection's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The collection's ID.")).array(),
              )
              .describe('Filter by collection IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'locale?': 'string',
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a collection's external id."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A collection's external id.")).array(),
              )
              .describe('Filter by collection external ids.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'q?': type('string').describe(
          "Search term to filter the currency's searchable properties.",
        ),
        'code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a currency code.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A currency code.')).array(),
              )
              .describe('Filter by currency codes.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies/:code',
    sValidator('param', type({ code: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreCreateCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreUpdateCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses',
    sValidator(
      'query',
      type({
        'city?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a city.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A city.')).array(),
              )
              .describe('Filter by cities.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'postal_code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a postal code.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A postal code.')).array(),
              )
              .describe('Filter by postal codes.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'country_code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a country code.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A country code.')).array(),
              )
              .describe('Filter by country codes.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'q?': type('string').describe("Search term to filter the address's searchable properties."),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'locale?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("The customer's with deleted."),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreCreateCustomerAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', type({ address_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', type({ address_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreUpdateCustomerAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', type({ address_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/gift-cards/:idOrCode',
    sValidator('param', type({ idOrCode: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/locales',
    sValidator('query', type({ 'locale?': 'string' })),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by an order ID.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('An order ID.')).array(),
              )
              .describe('Filter by order IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe("The order's $and."),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe("The order's $or."),
        'status?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              "'canceled' | 'requires_action' | 'pending' | 'completed' | 'draft' | 'archived'",
            ).describe("The order's status."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    "'canceled' | 'requires_action' | 'pending' | 'completed' | 'draft' | 'archived'",
                  ).describe("The status's details."),
                ).array(),
              )
              .describe("The order's status."),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/accept',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreAcceptOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/cancel',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/decline',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreDeclineOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/request',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreRequestOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreCreatePaymentCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreInitializePaymentSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions/:session_id',
    sValidator('param', type({ id: 'string', session_id: 'string' })),
    sValidator(
      'query',
      type({
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreUpdatePaymentSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/payment-providers',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        region_id: type('string').describe('Filter by a region ID.'),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'q?': type('string').describe("Search term to filter the product category's properties."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product category's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product category ID.')).array(),
              )
              .describe('Filter by product category IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'description?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe(
              'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
            ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A description.')).array(),
              )
              .describe(
                'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'handle?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a category's handle."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A handle.')).array(),
              )
              .describe('Filter by category handles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'parent_category_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('The ID of a category to retrieve its child categories.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product category's ID.")).array(),
              )
              .describe('The ID of categories to retrieve their child categories.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'include_ancestors_tree?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          ),
        'include_descendants_tree?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
          ),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the category's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the category's update date."),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe("The product category's $or."),
        'name?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a product category name.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product category name.')).array(),
              )
              .describe('Filter by product category names.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': 'string',
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product category's external id."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product category's external id.")).array(),
              )
              .describe('Filter by product category external ids.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'include_ancestors_tree?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          ),
        'include_descendants_tree?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
          ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options',
    sValidator(
      'query',
      type({
        'locale?': 'string',
        'q?': type('string').describe(
          "A search term to filter the product option's searchable fields.",
        ),
        'title?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by the product option's title."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product option title.')).array(),
              )
              .describe('Filter by multiple product option titles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'is_exclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by whether the product option is exclusive to a product or global.'),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a product option's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a product option's update date."),
        'deleted_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a product option's deletion date."),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("The product option's with deleted."),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product option's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The product option's ID.")).array(),
              )
              .describe('Filter by product option IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'q?': type('string').describe("Query to search product tag's searchable fields."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product tag's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product tag's ID.")).array(),
              )
              .describe('Filter by product tag IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'value?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product tag's value."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product tag's value.")).array(),
              )
              .describe('Filter by product tag values.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the tag's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the tag's update date."),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': 'string',
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product tag's external ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product tag's external ID.")).array(),
              )
              .describe('Filter by product tag external IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'q?': type('string').describe("Query to search the product type's searchable fields."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product type's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product type's ID.")).array(),
              )
              .describe('Filter by product type IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'value?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product type's value."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product type's value.")).array(),
              )
              .describe('Filter by product type values.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the type's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the type's update date."),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': 'string',
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product type's external ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product type's external ID.")).array(),
              )
              .describe('Filter by product type external IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-variants',
    sValidator(
      'query',
      type({
        'locale?': 'string',
        'sku?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product variant's sku."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The product variant's sku.")).array(),
              )
              .describe('Filter by product variant skus.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'manage_inventory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by whether Medusa manages inventory for the product variant.'),
        'allow_backorder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by whether backorders are allowed for the product variant.'),
        'product_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a product ID to retrieve its variants.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The product's ID.")).array(),
              )
              .describe('Filter by product IDs to retrieve their variants.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'q?': type('string').describe('Query to search variants by their searchable fields.'),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product variant's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The product variant's ID.")).array(),
              )
              .describe('Filter by product variant IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'options?': type({
          'value?': type('string').describe("The option's value."),
          'option_id?': type('string').describe("The option's ID."),
        }).describe("Apply filters on the product variant's options."),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by exact value.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by exact value.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by not equal to the given value.'),
          '$in?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values included in the given array.'),
          '$nin?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values not included in the given array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by not equal to the given value.'),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe('Filter by values greater than the given value.'),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to the given value.',
          ),
          '$lt?': type('string').describe('Filter by values less than the given value.'),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to the given value.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find overlapping values.'),
          '$contains?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$contained?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value exists or not.'),
        }).describe("Filter by the product variant's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by exact value.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by exact value.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by not equal to the given value.'),
          '$in?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values included in the given array.'),
          '$nin?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values not included in the given array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by not equal to the given value.'),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe('Filter by values greater than the given value.'),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to the given value.',
          ),
          '$lt?': type('string').describe('Filter by values less than the given value.'),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to the given value.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find overlapping values.'),
          '$contains?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$contained?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value exists or not.'),
        }).describe("Filter by the product variant's last update date."),
        'deleted_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by exact value.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by exact value.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by not equal to the given value.'),
          '$in?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values included in the given array.'),
          '$nin?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values not included in the given array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by not equal to the given value.'),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe('Filter by values greater than the given value.'),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to the given value.',
          ),
          '$lt?': type('string').describe('Filter by values less than the given value.'),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to the given value.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find overlapping values.'),
          '$contains?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$contained?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value exists or not.'),
        }).describe("Filter by the product variant's deletion date."),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("The product variant's with deleted."),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'q?': type('string').describe("Search term to filter the product's searchable properties."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a product ID.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product ID.')).array(),
              )
              .describe('Filter by product IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'title?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a title.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A title.')).array(),
              )
              .describe('Filter by titles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'handle?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a product handle.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product handle.')).array(),
              )
              .describe('Filter by product handles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'is_giftcard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the product is a gift card.'),
        'collection_id?': type('unknown').describe(
          "Filter by a collection's ID to retrieve the products in it.",
        ),
        'tag_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product tag's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product tag ID.')).array(),
              )
              .describe('Filter by product tag IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'type_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product type's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product type ID.')).array(),
              )
              .describe('Filter by product type IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the product's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the product's update date."),
        'region_id?': type('string').describe(
          "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
        ),
        'province?': type('string').describe(
          'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
        ),
        'sales_channel_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('The ID of a sales channel to retrieve products in it.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A sales channel's ID.")).array(),
              )
              .describe('The IDs of sales channels to retrieve products in them.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'category_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('The ID of a product category to retrieve products in it.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product category's ID.")).array(),
              )
              .describe('The ID of product categories to retrieve products in them.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'variants?': type(
          type({
            'sku?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("The variant's SKU."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('A variant SKU.')).array(),
                  )
                  .describe("The variant's SKUs."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'manage_inventory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe("Filter by whether Medusa manages the variant's inventory."),
            'allow_backorder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Filter by whether backorders are allowed for the variant.'),
            'product_id?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's product ID."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's product ID.")).array(),
                  )
                  .describe("Filter by the variant's product IDs."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'q?': type('string').describe(
              "Search term to filter the variant's searchable properties.",
            ),
            'id?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's ID."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's ID.")).array(),
                  )
                  .describe("Filter by the variant's IDs."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'options?': type({
              'value?': type('string').describe("Filter by the option's value."),
              'option_id?': type('string').describe("Filter by the option's option ID."),
            }).describe("Filter by the variant's options."),
            'created_at?': type({
              '$and?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$or?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$eq?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by exact value.'),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by exact value.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$ne?': type('string').describe('Filter by not equal to the given value.'),
              '$in?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values included in the given array.'),
              '$nin?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not included in the given array.'),
              '$not?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by not equal to the given value.'),
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by values not matching the conditions in this parameter.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$gt?': type('string').describe('Filter by values greater than the given value.'),
              '$gte?': type('string').describe(
                'Filter by values greater than or equal to the given value.',
              ),
              '$lt?': type('string').describe('Filter by values less than the given value.'),
              '$lte?': type('string').describe(
                'Filter by values less than or equal to the given value.',
              ),
              '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
              '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
              '$ilike?': type('string').describe(
                'Apply a case-insensitive `like` filter. Useful for strings only.',
              ),
              '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
              '$overlap?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find overlapping values.'),
              '$contains?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$contained?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Filter by whether a value exists or not.'),
            }).describe("The variant's created at."),
            'updated_at?': type({
              '$and?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$or?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$eq?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by exact value.'),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by exact value.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$ne?': type('string').describe('Filter by not equal to the given value.'),
              '$in?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values included in the given array.'),
              '$nin?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not included in the given array.'),
              '$not?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by not equal to the given value.'),
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by values not matching the conditions in this parameter.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$gt?': type('string').describe('Filter by values greater than the given value.'),
              '$gte?': type('string').describe(
                'Filter by values greater than or equal to the given value.',
              ),
              '$lt?': type('string').describe('Filter by values less than the given value.'),
              '$lte?': type('string').describe(
                'Filter by values less than or equal to the given value.',
              ),
              '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
              '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
              '$ilike?': type('string').describe(
                'Apply a case-insensitive `like` filter. Useful for strings only.',
              ),
              '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
              '$overlap?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find overlapping values.'),
              '$contains?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$contained?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Filter by whether a value exists or not.'),
            }).describe("The variant's updated at."),
            'deleted_at?': type({
              '$and?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$or?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$eq?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by exact value.'),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by exact value.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$ne?': type('string').describe('Filter by not equal to the given value.'),
              '$in?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values included in the given array.'),
              '$nin?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not included in the given array.'),
              '$not?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by not equal to the given value.'),
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by values not matching the conditions in this parameter.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$gt?': type('string').describe('Filter by values greater than the given value.'),
              '$gte?': type('string').describe(
                'Filter by values greater than or equal to the given value.',
              ),
              '$lt?': type('string').describe('Filter by values less than the given value.'),
              '$lte?': type('string').describe(
                'Filter by values less than or equal to the given value.',
              ),
              '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
              '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
              '$ilike?': type('string').describe(
                'Apply a case-insensitive `like` filter. Useful for strings only.',
              ),
              '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
              '$overlap?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find overlapping values.'),
              '$contains?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$contained?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Filter by whether a value exists or not.'),
            }).describe("The variant's deleted at."),
            'limit?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Limit the number of items returned in the list.'),
            'offset?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('The number of items to skip when retrieving a list.'),
            'order?': type('string').describe(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe("The variant's with deleted."),
            'fields?': type('string').describe(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            '$and?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type({})).array(),
              )
              .describe(
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              ),
            '$or?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type({})).array(),
              )
              .describe(
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              ),
          }).describe("The product's variants."),
        ).and(
          type({
            'sku?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's sku."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's sku.")).array(),
                  )
                  .describe("Filter by the variant's skus."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'ean?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's ean."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's ean.")).array(),
                  )
                  .describe("Filter by the variant's eans."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'upc?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's upc."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's upc.")).array(),
                  )
                  .describe("Filter by the variant's upcs."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'barcode?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's barcode."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's barcode.")).array(),
                  )
                  .describe("Filter by the variant's barcodes."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          }).describe('Filter the products by their variants.'),
        ),
        'country_code?': type('string').describe("The product's country code."),
        'cart_id?': type('string').describe("The product's cart id."),
        'locale?': 'string',
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product's external ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('The external ID.')).array(),
              )
              .describe('Filter by external IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'option_value_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe(
              'Filter by a product option value ID to retrieve products that have variants with that option value.',
            ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('The product option value ID.')).array(),
              )
              .describe(
                'Filter by product option value IDs to retrieve products that have variants with those option values.',
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'option_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe(
              'Filter by a product option ID to retrieve products that have variants with that option.',
            ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('The product option ID.')).array(),
              )
              .describe(
                'Filter by product option IDs to retrieve products that have variants with those options.',
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'region_id?': type('string').describe(
          "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
        ),
        'country_code?': type('string').describe(
          "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
        ),
        'province?': type('string').describe(
          'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
        ),
        'cart_id?': type('string').describe(
          "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'q?': type('string').describe("Search term to filter the region's searchable properties."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a region's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A region's ID.")).array(),
              )
              .describe('Filter by region IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'name?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a region name.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A region's name.")).array(),
              )
              .describe('Filter by region names.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'currency_code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe(
              'Filter by a currency code to retrieve regions that use that code.',
            ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A currency code.')).array(),
              )
              .describe(
                'Filter by currency codes to retrieve regions that use one of these codes.',
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/returns',
    sValidator('query', type({ 'locale?': 'string' })),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreCreateReturnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/search',
    sValidator('query', type({ 'locale?': 'string' })),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          queries: type(
            type(
              type({
                entity: type('string').describe(
                  'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                ),
                'fields?': type(type('string').describe("A field's dotted path."))
                  .array()
                  .describe(
                    'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                  ),
                'filters?': type(
                  type({
                    '$and?': type(type({}))
                      .array()
                      .describe(
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      ),
                    '$or?': type(type({}))
                      .array()
                      .describe(
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      ),
                    '$not?': type(
                      type({
                        '$and?': type(type({}))
                          .array()
                          .describe(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        '$or?': type(type({}))
                          .array()
                          .describe(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        '$not?': type(
                          type({
                            '$and?': type(type({}))
                              .array()
                              .describe(
                                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                              ),
                            '$or?': type(type({}))
                              .array()
                              .describe(
                                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                              ),
                            '$not?': type(
                              type({
                                '$and?': type(type({}))
                                  .array()
                                  .describe(
                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  ),
                                '$or?': type(type({}))
                                  .array()
                                  .describe(
                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  ),
                                '$not?': type(
                                  type({}).describe(
                                    'Filter by values not matching the conditions in this parameter.',
                                  ),
                                ).and(
                                  type({}).describe(
                                    'Filter by values not matching the conditions in this parameter.',
                                  ),
                                ),
                                'q?': type('string').describe(
                                  'The free-text query to match the documents against.',
                                ),
                              }).describe(
                                'Filter by values not matching the conditions in this parameter.',
                              ),
                            ).and(
                              type({}).describe(
                                'Filter by values not matching the conditions in this parameter.',
                              ),
                            ),
                            'q?': type('string').describe(
                              'The free-text query to match the documents against.',
                            ),
                          }).describe(
                            'Filter by values not matching the conditions in this parameter.',
                          ),
                        ).and(
                          type({}).describe(
                            'Filter by values not matching the conditions in this parameter.',
                          ),
                        ),
                        'q?': type('string').describe(
                          'The free-text query to match the documents against.',
                        ),
                      }).describe(
                        'Filter by values not matching the conditions in this parameter.',
                      ),
                    ).and(
                      type({}).describe(
                        'Filter by values not matching the conditions in this parameter.',
                      ),
                    ),
                    'q?': type('string').describe(
                      'The free-text query to match the documents against.',
                    ),
                  }).describe('The filters to apply, including the free-text query as `q`.'),
                ).and(
                  type({}).describe('The filters to apply, including the free-text query as `q`.'),
                ),
                'pagination?': SearchPaginationSchema,
              }).describe("A single query to run against one of the store's search indexes."),
            ).and(
              type({ 'search_options?': SearchOptionsSchema }).describe(
                'The options changing how the query is matched, scored, and aggregated.',
              ),
            ),
          )
            .array()
            .describe('The queries to run, in the order their results are returned in.'),
        }).describe('A batch of queries to run in one round-trip to the search engine.'),
      ).or(
        type(
          type({
            entity: type('string').describe(
              'The name of the index to query, which defaults to the index whose name\nequals the entity.',
            ),
            'fields?': type(type('string').describe("A field's dotted path."))
              .array()
              .describe(
                'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
              ),
            'filters?': type(
              type({
                '$and?': type(type({}))
                  .array()
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type(type({}))
                  .array()
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$not?': type(
                  type({
                    '$and?': type(type({}))
                      .array()
                      .describe(
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      ),
                    '$or?': type(type({}))
                      .array()
                      .describe(
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      ),
                    '$not?': type(
                      type({
                        '$and?': type(type({}))
                          .array()
                          .describe(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        '$or?': type(type({}))
                          .array()
                          .describe(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        '$not?': type(
                          type({
                            '$and?': type(type({}))
                              .array()
                              .describe(
                                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                              ),
                            '$or?': type(type({}))
                              .array()
                              .describe(
                                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                              ),
                            '$not?': type(
                              type({
                                '$and?': type(type({}))
                                  .array()
                                  .describe(
                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  ),
                                '$or?': type(type({}))
                                  .array()
                                  .describe(
                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  ),
                                '$not?': type(
                                  type({}).describe(
                                    'Filter by values not matching the conditions in this parameter.',
                                  ),
                                ).and(
                                  type({}).describe(
                                    'Filter by values not matching the conditions in this parameter.',
                                  ),
                                ),
                                'q?': type('string').describe(
                                  'The free-text query to match the documents against.',
                                ),
                              }).describe(
                                'Filter by values not matching the conditions in this parameter.',
                              ),
                            ).and(
                              type({}).describe(
                                'Filter by values not matching the conditions in this parameter.',
                              ),
                            ),
                            'q?': type('string').describe(
                              'The free-text query to match the documents against.',
                            ),
                          }).describe(
                            'Filter by values not matching the conditions in this parameter.',
                          ),
                        ).and(
                          type({}).describe(
                            'Filter by values not matching the conditions in this parameter.',
                          ),
                        ),
                        'q?': type('string').describe(
                          'The free-text query to match the documents against.',
                        ),
                      }).describe(
                        'Filter by values not matching the conditions in this parameter.',
                      ),
                    ).and(
                      type({}).describe(
                        'Filter by values not matching the conditions in this parameter.',
                      ),
                    ),
                    'q?': type('string').describe(
                      'The free-text query to match the documents against.',
                    ),
                  }).describe('Filter by values not matching the conditions in this parameter.'),
                ).and(
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                ),
                'q?': type('string').describe(
                  'The free-text query to match the documents against.',
                ),
              }).describe('The filters to apply, including the free-text query as `q`.'),
            ).and(type({}).describe('The filters to apply, including the free-text query as `q`.')),
            'pagination?': SearchPaginationSchema,
          }).describe("A single query to run against one of the store's search indexes."),
        ).and(
          type({ 'search_options?': SearchOptionsSchema }).describe(
            'The options changing how the query is matched, scored, and aggregated.',
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/shipping-options',
    sValidator(
      'query',
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        cart_id: type('string').describe('The ID of the cart to retrieve its shipping options.'),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'is_return?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the shipping option can be used for returns.'),
        'locale?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/shipping-options/:id/calculate',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator(
      'json',
      type({
        cart_id: type('string').describe('The ID of the cart the shipping option is used in.'),
        'data?': type({}).describe(
          "Custom data that's useful for the fulfillment provider to calculate the price.",
        ),
      }).describe("The calculation's details."),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts',
    sValidator(
      'query',
      type({
        'currency_code?': type('string').describe(
          "Filter by the store credit account's currency code.",
        ),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a store credit account's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a store credit account's update date."),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'locale?': 'string',
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
      }),
    ),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/store-credit-accounts/claim',
    sValidator('query', type({ 'locale?': 'string' })),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    sValidator('json', StoreClaimStoreCreditAccountParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string' })),
    sValidator('header', type({ 'x-publishable-api-key': 'string', 'x-medusa-locale?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
