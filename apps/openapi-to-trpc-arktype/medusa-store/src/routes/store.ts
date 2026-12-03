import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SearchOptionsSchema,
  SearchPaginationSchema,
  SearchResultMetadataSchema,
  StoreAddCartShippingMethodsBaseSchema,
  StoreCartResponseSchema,
  StoreCartSchema,
  StoreClaimStoreCreditAccountResponseSchema,
  StoreCollectionResponseSchema,
  StoreCollectionSchema,
  StoreCreateCartSchema,
  StoreCreateReturnItemSchema,
  StoreCreateReturnShippingSchema,
  StoreCurrencyListResponseSchema,
  StoreCurrencyResponseSchema,
  StoreCustomerAddressListResponseSchema,
  StoreCustomerAddressResponseSchema,
  StoreCustomerResponseSchema,
  StoreCustomerSchema,
  StoreLocaleListResponseSchema,
  StoreOrderResponseSchema,
  StoreOrderSchema,
  StorePaymentCollectionResponseSchema,
  StorePaymentProviderSchema,
  StoreProductCategoryListResponseSchema,
  StoreProductCategoryResponseSchema,
  StoreProductListResponseSchema,
  StoreProductOptionResponseSchema,
  StoreProductOptionSchema,
  StoreProductResponseSchema,
  StoreProductTagListResponseSchema,
  StoreProductTagResponseSchema,
  StoreProductTypeListResponseSchema,
  StoreProductTypeResponseSchema,
  StoreProductVariantSchema,
  StoreRegionSchema,
  StoreReturnReasonResponseSchema,
  StoreReturnReasonSchema,
  StoreReturnResponseSchema,
  StoreShippingOptionListResponseSchema,
  StoreShippingOptionResponseSchema,
  StoreStoreCreditAccountResponseSchema,
  StoreStoreCreditAccountsResponseSchema,
  UpdateCartDataSchema,
} from '../components'

const t = initTRPC.create()

export const storeRouter = t.router({
  postStoreCarts: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        body: type(StoreCreateCartSchema)
          .and(
            type({
              'additional_data?': type({}).describe(
                'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              ),
            }).describe("The cart's details."),
          )
          .describe("The cart's details."),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCartsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreCartResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        body: type(UpdateCartDataSchema)
          .and(
            type({
              'additional_data?': type({}).describe(
                'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              ),
            }).describe('The properties to update in the cart item.'),
          )
          .describe('The properties to update in the cart item.'),
      }),
    )
    .output(type({ cart: StoreCartSchema }).describe("The updated cart's details."))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdComplete: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(
      type(
        type({
          type: type('string').describe(
            'The type of the returned object. In this case, the order is returned because the cart was completed successfully.',
          ),
          order: StoreOrderSchema,
        }).describe("The created order's details."),
      ).or(
        type({
          type: type('string').describe(
            'The type of the returned object. In this case, the cart is returned because an error has occurred.',
          ),
          cart: StoreCartSchema,
          error: type({
            message: type('string').describe("The error's message."),
            name: type('string').describe("The error's name."),
            type: type('string').describe(
              "The error's type. Can be a [MedusaError type](https://docs.medusajs.com/learn/fundamentals/api-routes/errors#medusaerror-types) or `payment_authorization_error` or `payment_requires_more_error` for payment-related errors.\n",
            ),
          }).describe("The error's details."),
        }).describe('The details of why the cart completion failed.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdCustomer: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        'additional_data?': type({}).describe(
          'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdGiftCards: t.procedure
    .input(
      type({
        id: 'string',
        'locale?': 'string',
        code: type('string').describe("The gift card's code."),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdGiftCards: t.procedure
    .input(
      type({
        id: 'string',
        'locale?': 'string',
        code: type('string').describe('The gift card code to remove from the cart.'),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdLineItems: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        body: type(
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
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdLineItemsLineId: t.procedure
    .input(
      type({
        id: 'string',
        line_id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        body: type(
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
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdLineItemsLineId: t.procedure
    .input(
      type({
        id: 'string',
        line_id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(
      type(
        type({
          id: type('string').describe('The ID of the deleted line item.'),
          object: type('string').describe('The name of the deleted object.'),
          deleted: type('boolean').describe('Whether the item was deleted.'),
        }).describe("The deletion's details."),
      )
        .and(
          type({
            'parent?': StoreCartSchema.describe('The cart that the item belonged to.'),
          }).describe("The deletion's details."),
        )
        .describe("The deletion's details."),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdPromotions: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        promo_codes: type(type('string').describe('A promotion code.'))
          .array()
          .describe('Promotion codes to add to the cart.'),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCartsIdPromotions: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        promo_codes: type(type('string').describe('A promotion code to remove from the cart.'))
          .array()
          .describe('The promotion code to remove from the cart.'),
      }),
    )
    .output(type({ cart: StoreCartSchema }).describe("The cart's details."))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdShippingMethods: t.procedure
    .input(
      type({
        id: 'string',
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        body: type(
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
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdStoreCredits: t.procedure
    .input(
      type({
        id: 'string',
        'locale?': 'string',
        amount: type('number').describe('The amount of store credits to add to the cart.'),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCartsIdTaxes: t.procedure
    .input(
      type({
        id: 'string',
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    )
    .output(StoreCartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCollections: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'title?': type(type('string').describe("Filter by a collection's title.")).or(
          type(type('string').describe('A title.'))
            .array()
            .describe('Filter by collection titles.'),
        ),
        'created_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the collection's creation date."),
        'updated_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the collection's update date."),
        'handle?': type(type('string').describe("Filter by a collection's handle.")).or(
          type(type('string').describe('A handle.'))
            .array()
            .describe('Filter by collection handles.'),
        ),
        'q?': type('string').describe(
          "Search term to filter the collection's searchable properties.",
        ),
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
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
        'id?': type(type('string').describe("Filter by a collection's ID.")).or(
          type(type('string').describe("The collection's ID."))
            .array()
            .describe('Filter by collection IDs.'),
        ),
        'locale?': 'string',
        'external_id?': type(type('string').describe("Filter by a collection's external id.")).or(
          type(type('string').describe("A collection's external id."))
            .array()
            .describe('Filter by collection external ids.'),
        ),
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The paginated list of collections.'),
      ).and(
        type({
          collections: type(StoreCollectionSchema)
            .array()
            .describe("The collection's collections."),
        }).describe('The paginated list of collections.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCollectionsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCurrencies: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'q?': type('string').describe(
          "Search term to filter the currency's searchable properties.",
        ),
        'code?': type(type('string').describe('Filter by a currency code.')).or(
          type(type('string').describe('A currency code.'))
            .array()
            .describe('Filter by currency codes.'),
        ),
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
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreCurrencyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCurrenciesCode: t.procedure
    .input(
      type({
        code: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreCurrencyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomers: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
        'email?': type('string.email').describe("The customer's email."),
        'company_name?': type('string').describe("The customer's company name."),
        'first_name?': type('string').describe("The customer's first name."),
        'last_name?': type('string').describe("The customer's last name."),
        'phone?': type('string').describe("The customer's phone."),
        'metadata?': type({}).describe("The customer's metadata, can hold custom key-value pairs."),
      }),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMe: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreCustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMe: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
        'company_name?': type('string').describe("The customer's company name."),
        'first_name?': type('string').describe("The customer's first name."),
        'last_name?': type('string').describe("The customer's last name."),
        'phone?': type('string').describe("The customer's phone."),
        'metadata?': type({}).describe("The customer's metadata, can hold custom key-value pairs."),
      }),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMeAddresses: t.procedure
    .input(
      type({
        'city?': type(type('string').describe('Filter by a city.')).or(
          type(type('string').describe('A city.')).array().describe('Filter by cities.'),
        ),
        'postal_code?': type(type('string').describe('Filter by a postal code.')).or(
          type(type('string').describe('A postal code.'))
            .array()
            .describe('Filter by postal codes.'),
        ),
        'country_code?': type(type('string').describe('Filter by a country code.')).or(
          type(type('string').describe('A country code.'))
            .array()
            .describe('Filter by country codes.'),
        ),
        'q?': type('string').describe("Search term to filter the address's searchable properties."),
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
        'locale?': 'string',
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type('boolean').describe("The customer's with deleted."),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    )
    .output(StoreCustomerAddressListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMeAddresses: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
        'first_name?': type('string').describe("The customer's first name."),
        'last_name?': type('string').describe("The customer's last name."),
        'phone?': type('string').describe("The customer's phone."),
        'company?': type('string').describe("The address's company."),
        'address_1?': type('string').describe("The address's first line."),
        'address_2?': type('string').describe("The address's second line."),
        'city?': type('string').describe("The address's city."),
        'country_code?': type('string').describe("The address's country code."),
        'province?': type('string').describe(
          "The address's ISO 3166-2 province code. Must be lower-case.",
        ),
        'postal_code?': type('string').describe("The address's postal code."),
        'address_name?': type('string').describe("The address's name."),
        'is_default_shipping?': type('boolean').describe(
          'Whether the address is used by default for shipping during checkout.',
        ),
        'is_default_billing?': type('boolean').describe(
          'Whether the address is used by default for billing during checkout.',
        ),
        'metadata?': type({}).describe('Holds custom key-value pairs.'),
      }),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreCustomersMeAddressesAddressId: t.procedure
    .input(
      type({
        address_id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreCustomerAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreCustomersMeAddressesAddressId: t.procedure
    .input(
      type({
        address_id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
        'first_name?': type('string').describe("The customer's first name."),
        'last_name?': type('string').describe("The customer's last name."),
        'phone?': type('string').describe("The customer's phone."),
        'company?': type('string').describe("The address's company."),
        'address_1?': type('string').describe("The address's first line."),
        'address_2?': type('string').describe("The address's second line."),
        'city?': type('string').describe("The address's city."),
        'country_code?': type('string').describe("The address's country code."),
        'province?': type('string').describe(
          "The address's ISO 3166-2 province code. Must be lower-case.",
        ),
        'postal_code?': type('string').describe("The address's postal code."),
        'address_name?': type('string').describe("The address's name."),
        'is_default_shipping?': type('boolean').describe(
          'Whether the address is used by default for shipping during checkout.',
        ),
        'is_default_billing?': type('boolean').describe(
          'Whether the address is used by default for billing during checkout.',
        ),
        'metadata?': type({}).describe('Holds custom key-value pairs.'),
      }),
    )
    .output(StoreCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStoreCustomersMeAddressesAddressId: t.procedure
    .input(
      type({
        address_id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': 'string',
      }),
    )
    .output(
      type(
        type({
          id: type('string').describe("The address's ID."),
          object: type('string').describe('The name of the deleted object.'),
          deleted: type('boolean').describe('Whether the address was deleted.'),
        }).describe("The deletion's details."),
      )
        .and(
          type({
            'parent?': StoreCustomerSchema.describe(
              'The details of the customer the address belongs to.',
            ),
          }).describe("The deletion's details."),
        )
        .describe("The deletion's details."),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreGiftCardsIdOrCode: t.procedure
    .input(
      type({
        idOrCode: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreLocales: t.procedure
    .input(type({ 'locale?': 'string' }))
    .output(StoreLocaleListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreOrders: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'id?': type(type('string').describe('Filter by an order ID.')).or(
          type(type('string').describe('An order ID.')).array().describe('Filter by order IDs.'),
        ),
        '$and?': type(type({})).array().describe("The order's $and."),
        '$or?': type(type({})).array().describe("The order's $or."),
        'status?': type(
          type(
            "'canceled' | 'requires_action' | 'pending' | 'completed' | 'draft' | 'archived'",
          ).describe("The order's status."),
        ).or(
          type(
            type(
              "'canceled' | 'requires_action' | 'pending' | 'completed' | 'draft' | 'archived'",
            ).describe("The status's details."),
          )
            .array()
            .describe("The order's status."),
        ),
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
        'locale?': 'string',
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The paginated list of orders.'),
      ).and(
        type({ orders: type(StoreOrderSchema).array().describe("The order's orders.") }).describe(
          'The paginated list of orders.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreOrdersId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferAccept: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        token: type('string').describe(
          "The order transfer's token issued when the transfer was requested.",
        ),
      }),
    )
    .output(StoreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferCancel: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferDecline: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        token: type('string').describe(
          "The order transfer's token issued when the transfer was requested.",
        ),
      }),
    )
    .output(StoreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreOrdersIdTransferRequest: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        'description?': type('string').describe(
          "The transfer's description, which can be shown to the other customer receiving the request.",
        ),
        'update_order_email?': type('boolean').describe(
          "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
        ),
      }),
    )
    .output(StoreOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollections: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        cart_id: type('string').describe('The ID of the cart this payment collection is for.'),
      }),
    )
    .output(StorePaymentCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollectionsIdPaymentSessions: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
        provider_id: type('string').describe('The ID of the payment provider the customer chose.'),
        'data?': type({}).describe(
          'Any data necessary for the payment provider to process the payment.',
        ),
      }),
    )
    .output(StorePaymentCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorePaymentCollectionsIdPaymentSessionsSessionId: t.procedure
    .input(
      type({
        id: 'string',
        session_id: 'string',
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        client_data: type({}).describe(
          "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
        ),
      }),
    )
    .output(StorePaymentCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorePaymentProviders: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        region_id: type('string').describe('Filter by a region ID.'),
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
        'locale?': 'string',
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The list of payment providers.'),
      ).and(
        type({
          payment_providers: type(StorePaymentProviderSchema)
            .array()
            .describe('The list of payment providers.'),
        }).describe('The list of payment providers.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductCategories: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'q?': type('string').describe("Search term to filter the product category's properties."),
        'id?': type(type('string').describe("Filter by a product category's ID.")).or(
          type(type('string').describe('A product category ID.'))
            .array()
            .describe('Filter by product category IDs.'),
        ),
        'description?': type(
          type('string').describe(
            'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
          ),
        ).or(
          type(type('string').describe('A description.'))
            .array()
            .describe(
              'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
            ),
        ),
        'handle?': type(type('string').describe("Filter by a category's handle.")).or(
          type(type('string').describe('A handle.'))
            .array()
            .describe('Filter by category handles.'),
        ),
        'parent_category_id?': type(
          type('string').describe('The ID of a category to retrieve its child categories.'),
        ).or(
          type(type('string').describe("A product category's ID."))
            .array()
            .describe('The ID of categories to retrieve their child categories.'),
        ),
        'include_ancestors_tree?': type('boolean').describe(
          "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
        ),
        'include_descendants_tree?': type('boolean').describe(
          'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
        ),
        'created_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the category's creation date."),
        'updated_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the category's update date."),
        '$and?': type(type({}))
          .array()
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type(type({})).array().describe("The product category's $or."),
        'name?': type(type('string').describe('Filter by a product category name.')).or(
          type(type('string').describe('A product category name.'))
            .array()
            .describe('Filter by product category names.'),
        ),
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
        'locale?': 'string',
        'external_id?': type(
          type('string').describe("Filter by a product category's external id."),
        ).or(
          type(type('string').describe("A product category's external id."))
            .array()
            .describe('Filter by product category external ids.'),
        ),
      }),
    )
    .output(StoreProductCategoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductCategoriesId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'include_ancestors_tree?': type('boolean').describe(
          "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
        ),
        'include_descendants_tree?': type('boolean').describe(
          'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreProductCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductOptions: t.procedure
    .input(
      type({
        'locale?': 'string',
        'q?': type('string').describe(
          "A search term to filter the product option's searchable fields.",
        ),
        'title?': type(type('string').describe("Filter by the product option's title.")).or(
          type(type('string').describe('A product option title.'))
            .array()
            .describe('Filter by multiple product option titles.'),
        ),
        'is_exclusive?': type('boolean').describe(
          'Filter by whether the product option is exclusive to a product or global.',
        ),
        'created_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('Filter by an exact match.'))
              .array()
              .describe('Filter by an exact match.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('Filter by values in this array.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('Filter by values not in this array.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            ).or(
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            )
              .array()
              .describe('Filter by values not matching the conditions in this parameter.'),
          ),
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
          '$overlap?': type(
            type('string').describe(
              'Filter arrays that have overlapping values with this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(
            type('string').describe(
              'Filter arrays that contain some of the values of this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(
            type('string').describe('Filter arrays that contain all values of this parameter.'),
          )
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by a product option's creation date."),
        'updated_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('Filter by an exact match.'))
              .array()
              .describe('Filter by an exact match.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('Filter by values in this array.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('Filter by values not in this array.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            ).or(
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            )
              .array()
              .describe('Filter by values not matching the conditions in this parameter.'),
          ),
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
          '$overlap?': type(
            type('string').describe(
              'Filter arrays that have overlapping values with this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(
            type('string').describe(
              'Filter arrays that contain some of the values of this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(
            type('string').describe('Filter arrays that contain all values of this parameter.'),
          )
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by a product option's update date."),
        'deleted_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('Filter by an exact match.'))
              .array()
              .describe('Filter by an exact match.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('Filter by values in this array.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('Filter by values not in this array.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            ).or(
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            )
              .array()
              .describe('Filter by values not matching the conditions in this parameter.'),
          ),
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
          '$overlap?': type(
            type('string').describe(
              'Filter arrays that have overlapping values with this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(
            type('string').describe(
              'Filter arrays that contain some of the values of this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(
            type('string').describe('Filter arrays that contain all values of this parameter.'),
          )
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by a product option's deletion date."),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type('boolean').describe("The product option's with deleted."),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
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
        'id?': type(type('string').describe("Filter by a product option's ID.")).or(
          type(type('string').describe("The product option's ID."))
            .array()
            .describe('Filter by product option IDs.'),
        ),
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe('The number of items skipped before the returned items.'),
          count: type('number').describe('The total number of items.'),
          'estimate_count?': type('number').describe(
            'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
          ),
        }).describe('This list of product options.'),
      ).and(
        type({
          product_options: type(StoreProductOptionSchema)
            .array()
            .describe('The list of product options.'),
        }).describe('This list of product options.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductOptionsId: t.procedure
    .input(
      type({
        id: 'string',
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    )
    .output(StoreProductOptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTags: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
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
        'q?': type('string').describe("Query to search product tag's searchable fields."),
        'id?': type(type('string').describe("Filter by a product tag's ID.")).or(
          type(type('string').describe("A product tag's ID."))
            .array()
            .describe('Filter by product tag IDs.'),
        ),
        'value?': type(type('string').describe("Filter by a product tag's value.")).or(
          type(type('string').describe("A product tag's value."))
            .array()
            .describe('Filter by product tag values.'),
        ),
        'created_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the tag's creation date."),
        'updated_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the tag's update date."),
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
        'locale?': 'string',
        'external_id?': type(type('string').describe("Filter by a product tag's external ID.")).or(
          type(type('string').describe("A product tag's external ID."))
            .array()
            .describe('Filter by product tag external IDs.'),
        ),
      }),
    )
    .output(StoreProductTagListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTagsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreProductTagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTypes: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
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
        'q?': type('string').describe("Query to search the product type's searchable fields."),
        'id?': type(type('string').describe("Filter by a product type's ID.")).or(
          type(type('string').describe("A product type's ID."))
            .array()
            .describe('Filter by product type IDs.'),
        ),
        'value?': type(type('string').describe("Filter by a product type's value.")).or(
          type(type('string').describe("A product type's value."))
            .array()
            .describe('Filter by product type values.'),
        ),
        'created_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the type's creation date."),
        'updated_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the type's update date."),
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
        'locale?': 'string',
        'external_id?': type(type('string').describe("Filter by a product type's external ID.")).or(
          type(type('string').describe("A product type's external ID."))
            .array()
            .describe('Filter by product type external IDs.'),
        ),
      }),
    )
    .output(StoreProductTypeListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductTypesId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreProductTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductVariants: t.procedure
    .input(
      type({
        'locale?': 'string',
        'sku?': type(type('string').describe("Filter by a product variant's sku.")).or(
          type(type('string').describe("The product variant's sku."))
            .array()
            .describe('Filter by product variant skus.'),
        ),
        'manage_inventory?': type('boolean').describe(
          'Filter by whether Medusa manages inventory for the product variant.',
        ),
        'allow_backorder?': type('boolean').describe(
          'Filter by whether backorders are allowed for the product variant.',
        ),
        'product_id?': type(
          type('string').describe('Filter by a product ID to retrieve its variants.'),
        ).or(
          type(type('string').describe("The product's ID."))
            .array()
            .describe('Filter by product IDs to retrieve their variants.'),
        ),
        'q?': type('string').describe('Query to search variants by their searchable fields.'),
        'id?': type(type('string').describe("Filter by a product variant's ID.")).or(
          type(type('string').describe("The product variant's ID."))
            .array()
            .describe('Filter by product variant IDs.'),
        ),
        'options?': type({
          'value?': type('string').describe("The option's value."),
          'option_id?': type('string').describe("The option's ID."),
        }).describe("Apply filters on the product variant's options."),
        'created_at?': type({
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
          '$eq?': type(type('string').describe('Filter by exact value.')).or(
            type('string[]').describe('Filter by exact value.'),
          ),
          '$ne?': type('string').describe('Filter by not equal to the given value.'),
          '$in?': type('string[]').describe('Filter by values included in the given array.'),
          '$nin?': type('string[]').describe('Filter by values not included in the given array.'),
          '$not?': type(
            type(type('string').describe('Filter by not equal to the given value.')).or(
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type('string[]').describe(
              'Filter by values not matching the conditions in this parameter.',
            ),
          ),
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
          '$overlap?': type('string[]').describe(
            'Filter to apply on array properties to find overlapping values.',
          ),
          '$contains?': type('string[]').describe(
            'Filter to apply on array properties to find contained values.',
          ),
          '$contained?': type('string[]').describe(
            'Filter to apply on array properties to find contained values.',
          ),
          '$exists?': type('boolean').describe('Filter by whether a value exists or not.'),
        }).describe("Filter by the product variant's creation date."),
        'updated_at?': type({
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
          '$eq?': type(type('string').describe('Filter by exact value.')).or(
            type('string[]').describe('Filter by exact value.'),
          ),
          '$ne?': type('string').describe('Filter by not equal to the given value.'),
          '$in?': type('string[]').describe('Filter by values included in the given array.'),
          '$nin?': type('string[]').describe('Filter by values not included in the given array.'),
          '$not?': type(
            type(type('string').describe('Filter by not equal to the given value.')).or(
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type('string[]').describe(
              'Filter by values not matching the conditions in this parameter.',
            ),
          ),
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
          '$overlap?': type('string[]').describe(
            'Filter to apply on array properties to find overlapping values.',
          ),
          '$contains?': type('string[]').describe(
            'Filter to apply on array properties to find contained values.',
          ),
          '$contained?': type('string[]').describe(
            'Filter to apply on array properties to find contained values.',
          ),
          '$exists?': type('boolean').describe('Filter by whether a value exists or not.'),
        }).describe("Filter by the product variant's last update date."),
        'deleted_at?': type({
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
          '$eq?': type(type('string').describe('Filter by exact value.')).or(
            type('string[]').describe('Filter by exact value.'),
          ),
          '$ne?': type('string').describe('Filter by not equal to the given value.'),
          '$in?': type('string[]').describe('Filter by values included in the given array.'),
          '$nin?': type('string[]').describe('Filter by values not included in the given array.'),
          '$not?': type(
            type(type('string').describe('Filter by not equal to the given value.')).or(
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type('string[]').describe(
              'Filter by values not matching the conditions in this parameter.',
            ),
          ),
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
          '$overlap?': type('string[]').describe(
            'Filter to apply on array properties to find overlapping values.',
          ),
          '$contains?': type('string[]').describe(
            'Filter to apply on array properties to find contained values.',
          ),
          '$contained?': type('string[]').describe(
            'Filter to apply on array properties to find contained values.',
          ),
          '$exists?': type('boolean').describe('Filter by whether a value exists or not.'),
        }).describe("Filter by the product variant's deletion date."),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type('boolean').describe("The product variant's with deleted."),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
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
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned in the list.'),
          offset: type('number').describe('The number of items skipped before the retrieved list.'),
          count: type('number').describe('The total number of items available.'),
          'estimate_count?': type('number').describe(
            'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
          ),
        }).describe('The pagination details.'),
      ).and(
        type({
          variants: type(StoreProductVariantSchema)
            .array()
            .describe('The list of product variants.'),
        }).describe('The list of product variants.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProducts: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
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
        'q?': type('string').describe("Search term to filter the product's searchable properties."),
        'id?': type(type('string').describe('Filter by a product ID.')).or(
          type(type('string').describe('A product ID.')).array().describe('Filter by product IDs.'),
        ),
        'title?': type(type('string').describe('Filter by a title.')).or(
          type(type('string').describe('A title.')).array().describe('Filter by titles.'),
        ),
        'handle?': type(type('string').describe('Filter by a product handle.')).or(
          type(type('string').describe('A product handle.'))
            .array()
            .describe('Filter by product handles.'),
        ),
        'is_giftcard?': type('boolean').describe('Whether the product is a gift card.'),
        'collection_id?': type('unknown').describe(
          "Filter by a collection's ID to retrieve the products in it.",
        ),
        'tag_id?': type(type('string').describe("Filter by a product tag's ID.")).or(
          type(type('string').describe('A product tag ID.'))
            .array()
            .describe('Filter by product tag IDs.'),
        ),
        'type_id?': type(type('string').describe("Filter by a product type's ID.")).or(
          type(type('string').describe('A product type ID.'))
            .array()
            .describe('Filter by product type IDs.'),
        ),
        'created_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the product's creation date."),
        'updated_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('An exact match.'))
              .array()
              .describe('Filter by multiple exact matches.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('The value to match.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('The value not to match.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(type('string').describe('Filter by values not matching this parameter.')).or(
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
                '$eq?': type(type('string').describe('Filter by an exact match.')).or(
                  type(type('string').describe('The value to match.'))
                    .array()
                    .describe('Filter by multiple exact matches.'),
                ),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter by values in this array.'),
                '$nin?': type(type('string').describe('The value to not match'))
                  .array()
                  .describe('Filter by values not in this array.'),
                '$not?': type(
                  type(type('string').describe('Filter by values not matching this parameter')).or(
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ).or(
                  type(type('string').describe('The values to not match.'))
                    .array()
                    .describe('Filter by values not matching the values of this parameter.'),
                ),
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
                '$overlap?': type(type('string').describe('The value to match.'))
                  .array()
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type(type('string').describe('The values to match.'))
                  .array()
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type('boolean').describe(
                  'Filter by whether a value for this parameter exists (not `null`).',
                ),
              }).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(type('string').describe('The values to not match.'))
              .array()
              .describe('Filter by values not matching those in this parameter.'),
          ),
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
          '$overlap?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(type('string').describe('The values to match.'))
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by the product's update date."),
        'region_id?': type('string').describe(
          "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
        ),
        'province?': type('string').describe(
          'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
        ),
        'sales_channel_id?': type(
          type('string').describe('The ID of a sales channel to retrieve products in it.'),
        ).or(
          type(type('string').describe("A sales channel's ID."))
            .array()
            .describe('The IDs of sales channels to retrieve products in them.'),
        ),
        'category_id?': type(
          type('string').describe('The ID of a product category to retrieve products in it.'),
        ).or(
          type(type('string').describe("A product category's ID."))
            .array()
            .describe('The ID of product categories to retrieve products in them.'),
        ),
        'variants?': type(
          type({
            'sku?': type(type('string').describe("The variant's SKU.")).or(
              type(type('string').describe('A variant SKU.'))
                .array()
                .describe("The variant's SKUs."),
            ),
            'manage_inventory?': type('boolean').describe(
              "Filter by whether Medusa manages the variant's inventory.",
            ),
            'allow_backorder?': type('boolean').describe(
              'Filter by whether backorders are allowed for the variant.',
            ),
            'product_id?': type(type('string').describe("Filter by the variant's product ID.")).or(
              type(type('string').describe("A variant's product ID."))
                .array()
                .describe("Filter by the variant's product IDs."),
            ),
            'q?': type('string').describe(
              "Search term to filter the variant's searchable properties.",
            ),
            'id?': type(type('string').describe("Filter by the variant's ID.")).or(
              type(type('string').describe("A variant's ID."))
                .array()
                .describe("Filter by the variant's IDs."),
            ),
            'options?': type({
              'value?': type('string').describe("Filter by the option's value."),
              'option_id?': type('string').describe("Filter by the option's option ID."),
            }).describe("Filter by the variant's options."),
            'created_at?': type({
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
              '$eq?': type(type('string').describe('Filter by exact value.')).or(
                type('string[]').describe('Filter by exact value.'),
              ),
              '$ne?': type('string').describe('Filter by not equal to the given value.'),
              '$in?': type('string[]').describe('Filter by values included in the given array.'),
              '$nin?': type('string[]').describe(
                'Filter by values not included in the given array.',
              ),
              '$not?': type(
                type(type('string').describe('Filter by not equal to the given value.')).or(
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                ),
              ).or(
                type('string[]').describe(
                  'Filter by values not matching the conditions in this parameter.',
                ),
              ),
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
              '$overlap?': type('string[]').describe(
                'Filter to apply on array properties to find overlapping values.',
              ),
              '$contains?': type('string[]').describe(
                'Filter to apply on array properties to find contained values.',
              ),
              '$contained?': type('string[]').describe(
                'Filter to apply on array properties to find contained values.',
              ),
              '$exists?': type('boolean').describe('Filter by whether a value exists or not.'),
            }).describe("The variant's created at."),
            'updated_at?': type({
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
              '$eq?': type(type('string').describe('Filter by exact value.')).or(
                type('string[]').describe('Filter by exact value.'),
              ),
              '$ne?': type('string').describe('Filter by not equal to the given value.'),
              '$in?': type('string[]').describe('Filter by values included in the given array.'),
              '$nin?': type('string[]').describe(
                'Filter by values not included in the given array.',
              ),
              '$not?': type(
                type(type('string').describe('Filter by not equal to the given value.')).or(
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                ),
              ).or(
                type('string[]').describe(
                  'Filter by values not matching the conditions in this parameter.',
                ),
              ),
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
              '$overlap?': type('string[]').describe(
                'Filter to apply on array properties to find overlapping values.',
              ),
              '$contains?': type('string[]').describe(
                'Filter to apply on array properties to find contained values.',
              ),
              '$contained?': type('string[]').describe(
                'Filter to apply on array properties to find contained values.',
              ),
              '$exists?': type('boolean').describe('Filter by whether a value exists or not.'),
            }).describe("The variant's updated at."),
            'deleted_at?': type({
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
              '$eq?': type(type('string').describe('Filter by exact value.')).or(
                type('string[]').describe('Filter by exact value.'),
              ),
              '$ne?': type('string').describe('Filter by not equal to the given value.'),
              '$in?': type('string[]').describe('Filter by values included in the given array.'),
              '$nin?': type('string[]').describe(
                'Filter by values not included in the given array.',
              ),
              '$not?': type(
                type(type('string').describe('Filter by not equal to the given value.')).or(
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                ),
              ).or(
                type('string[]').describe(
                  'Filter by values not matching the conditions in this parameter.',
                ),
              ),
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
              '$overlap?': type('string[]').describe(
                'Filter to apply on array properties to find overlapping values.',
              ),
              '$contains?': type('string[]').describe(
                'Filter to apply on array properties to find contained values.',
              ),
              '$contained?': type('string[]').describe(
                'Filter to apply on array properties to find contained values.',
              ),
              '$exists?': type('boolean').describe('Filter by whether a value exists or not.'),
            }).describe("The variant's deleted at."),
            'limit?': type('number').describe('Limit the number of items returned in the list.'),
            'offset?': type('number').describe(
              'The number of items to skip when retrieving a list.',
            ),
            'order?': type('string').describe(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            'with_deleted?': type('boolean').describe("The variant's with deleted."),
            'fields?': type('string').describe(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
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
          }).describe("The product's variants."),
        ).and(
          type({
            'sku?': type(type('string').describe("Filter by the variant's sku.")).or(
              type(type('string').describe("A variant's sku."))
                .array()
                .describe("Filter by the variant's skus."),
            ),
            'ean?': type(type('string').describe("Filter by the variant's ean.")).or(
              type(type('string').describe("A variant's ean."))
                .array()
                .describe("Filter by the variant's eans."),
            ),
            'upc?': type(type('string').describe("Filter by the variant's upc.")).or(
              type(type('string').describe("A variant's upc."))
                .array()
                .describe("Filter by the variant's upcs."),
            ),
            'barcode?': type(type('string').describe("Filter by the variant's barcode.")).or(
              type(type('string').describe("A variant's barcode."))
                .array()
                .describe("Filter by the variant's barcodes."),
            ),
          }).describe('Filter the products by their variants.'),
        ),
        'country_code?': type('string').describe("The product's country code."),
        'cart_id?': type('string').describe("The product's cart id."),
        'locale?': 'string',
        'external_id?': type(type('string').describe("Filter by a product's external ID.")).or(
          type(type('string').describe('The external ID.'))
            .array()
            .describe('Filter by external IDs.'),
        ),
        'option_value_id?': type(
          type('string').describe(
            'Filter by a product option value ID to retrieve products that have variants with that option value.',
          ),
        ).or(
          type(type('string').describe('The product option value ID.'))
            .array()
            .describe(
              'Filter by product option value IDs to retrieve products that have variants with those option values.',
            ),
        ),
        'option_id?': type(
          type('string').describe(
            'Filter by a product option ID to retrieve products that have variants with that option.',
          ),
        ).or(
          type(type('string').describe('The product option ID.'))
            .array()
            .describe(
              'Filter by product option IDs to retrieve products that have variants with those options.',
            ),
        ),
      }),
    )
    .output(StoreProductListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreProductsId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .output(StoreProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreRegions: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'q?': type('string').describe("Search term to filter the region's searchable properties."),
        'id?': type(type('string').describe("Filter by a region's ID.")).or(
          type(type('string').describe("A region's ID.")).array().describe('Filter by region IDs.'),
        ),
        'name?': type(type('string').describe('Filter by a region name.')).or(
          type(type('string').describe("A region's name."))
            .array()
            .describe('Filter by region names.'),
        ),
        'currency_code?': type(
          type('string').describe(
            'Filter by a currency code to retrieve regions that use that code.',
          ),
        ).or(
          type(type('string').describe('A currency code.'))
            .array()
            .describe('Filter by currency codes to retrieve regions that use one of these codes.'),
        ),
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
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
        'locale?': 'string',
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The paginated list of regions.'),
      ).and(
        type({
          regions: type(StoreRegionSchema).array().describe('The list of regions.'),
        }).describe('The paginated list of regions.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreRegionsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(type({ region: StoreRegionSchema }).describe("The region's details."))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreReturnReasons: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
        'locale?': 'string',
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The paginated list of return reasons.'),
      ).and(
        type({
          return_reasons: type(StoreReturnReasonSchema)
            .array()
            .describe('The list of return reasons.'),
        }).describe('The paginated list of return reasons.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreReturnReasonsId: t.procedure
    .input(
      type({
        id: 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreReturnReasonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreReturns: t.procedure
    .input(
      type({
        'locale?': 'string',
        order_id: type('string').describe('The ID of the order this return is created for.'),
        items: type(StoreCreateReturnItemSchema).array().describe("The return's items."),
        return_shipping: StoreCreateReturnShippingSchema,
        'note?': type('string').describe('A note with more details about the return.'),
        'receive_now?': type('boolean').describe('Whether to mark the return as received.'),
        'location_id?': type('string').describe(
          'The ID of the location that items are returned to.',
        ),
      }),
    )
    .output(StoreReturnResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreSearch: t.procedure
    .input(
      type({
        'locale?': 'string',
        body: type(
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
                    type({}).describe(
                      'The filters to apply, including the free-text query as `q`.',
                    ),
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
        ),
      }),
    )
    .output(
      type({
        results: type(
          type({
            hits: type(
              type({
                id: type('string').describe(
                  "The value of the index's primary key for this document. `query.search` uses\nit to hydrate the rest of the entity through `query.graph`.",
                ),
                'score?': type('number').describe(
                  "The hit's relevance score. It's only returned when the query enables `include_score`.",
                ),
                document: type({}).describe(
                  'The retrievable fields the search engine returned for this document.',
                ),
                'highlights?': type({}).describe(
                  "The highlighted fragments of the matched fields, keyed by each field's dotted path. They're only returned when the query enables `highlight`.",
                ),
              }).describe('A document matching the query.'),
            )
              .array()
              .describe(
                "The documents matching the query, ordered by the query's sort or by relevance.",
              ),
            'facets?': type({}).describe(
              'The computed facets, keyed by the field they were requested on.',
            ),
            metadata: SearchResultMetadataSchema,
            'provider_metadata?': type({}).describe(
              'Extra details the search provider returned, passed through as-is.',
            ),
          }).describe('The results of one of the posted queries.'),
        )
          .array()
          .describe('The results of the posted queries, in the order they were sent in.'),
      }).describe('The results of the search queries.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreShippingOptions: t.procedure
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        cart_id: type('string').describe('The ID of the cart to retrieve its shipping options.'),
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
        'is_return?': type('boolean').describe(
          'Whether the shipping option can be used for returns.',
        ),
        'locale?': 'string',
      }),
    )
    .output(StoreShippingOptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreShippingOptionsIdCalculate: t.procedure
    .input(
      type({
        id: 'string',
        'locale?': 'string',
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        cart_id: type('string').describe('The ID of the cart the shipping option is used in.'),
        'data?': type({}).describe(
          "Custom data that's useful for the fulfillment provider to calculate the price.",
        ),
      }),
    )
    .output(StoreShippingOptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreStoreCreditAccounts: t.procedure
    .input(
      type({
        'currency_code?': type('string').describe(
          "Filter by the store credit account's currency code.",
        ),
        'created_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('Filter by an exact match.'))
              .array()
              .describe('Filter by an exact match.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('Filter by values in this array.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('Filter by values not in this array.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            ).or(
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            )
              .array()
              .describe('Filter by values not matching the conditions in this parameter.'),
          ),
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
          '$overlap?': type(
            type('string').describe(
              'Filter arrays that have overlapping values with this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(
            type('string').describe(
              'Filter arrays that contain some of the values of this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(
            type('string').describe('Filter arrays that contain all values of this parameter.'),
          )
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by a store credit account's creation date."),
        'updated_at?': type({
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
          '$eq?': type(type('string').describe('Filter by an exact match.')).or(
            type(type('string').describe('Filter by an exact match.'))
              .array()
              .describe('Filter by an exact match.'),
          ),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type(type('string').describe('Filter by values in this array.'))
            .array()
            .describe('Filter by values in this array.'),
          '$nin?': type(type('string').describe('Filter by values not in this array.'))
            .array()
            .describe('Filter by values not in this array.'),
          '$not?': type(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            ).or(
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
            ),
          ).or(
            type(
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
            )
              .array()
              .describe('Filter by values not matching the conditions in this parameter.'),
          ),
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
          '$overlap?': type(
            type('string').describe(
              'Filter arrays that have overlapping values with this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type(
            type('string').describe(
              'Filter arrays that contain some of the values of this parameter.',
            ),
          )
            .array()
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type(
            type('string').describe('Filter arrays that contain all values of this parameter.'),
          )
            .array()
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type('boolean').describe(
            'Filter by whether a value for this parameter exists (not `null`).',
          ),
        }).describe("Filter by a store credit account's update date."),
        'limit?': type('number').describe('Limit the number of items returned in the list.'),
        'offset?': type('number').describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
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
        'locale?': 'string',
        'with_deleted?': type('boolean').describe(
          'Whether to include deleted records in the result.',
        ),
      }),
    )
    .output(StoreStoreCreditAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoreStoreCreditAccountsClaim: t.procedure
    .input(
      type({
        'locale?': 'string',
        code: type('string').describe("The store credit account's code."),
      }),
    )
    .output(StoreClaimStoreCreditAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoreStoreCreditAccountsId: t.procedure
    .input(type({ id: 'string', 'locale?': 'string' }))
    .output(StoreStoreCreditAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
