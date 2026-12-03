import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SearchOptionsSchema,
  SearchPaginationSchema,
  SearchResultMetadataSchema,
  StoreAcceptOrderTransferSchema,
  StoreAddCartShippingMethodsBaseSchema,
  StoreAddGiftCardToCartSchema,
  StoreAddStoreCreditsToCartSchema,
  StoreCartSchema,
  StoreCartAddPromotionSchema,
  StoreCartRemovePromotionSchema,
  StoreCartResponseSchema,
  StoreClaimStoreCreditAccountParamsSchema,
  StoreClaimStoreCreditAccountResponseSchema,
  StoreCollectionSchema,
  StoreCollectionResponseSchema,
  StoreCreateCartSchema,
  StoreCreateCustomerSchema,
  StoreCreateCustomerAddressSchema,
  StoreCreatePaymentCollectionSchema,
  StoreCreateReturnSchema,
  StoreCurrencyListResponseSchema,
  StoreCurrencyResponseSchema,
  StoreCustomerSchema,
  StoreCustomerAddressListResponseSchema,
  StoreCustomerAddressResponseSchema,
  StoreCustomerResponseSchema,
  StoreDeclineOrderTransferSchema,
  StoreInitializePaymentSessionSchema,
  StoreLocaleListResponseSchema,
  StoreOrderSchema,
  StoreOrderResponseSchema,
  StorePaymentCollectionResponseSchema,
  StorePaymentProviderSchema,
  StoreProductCategoryListResponseSchema,
  StoreProductCategoryResponseSchema,
  StoreProductListResponseSchema,
  StoreProductOptionSchema,
  StoreProductOptionResponseSchema,
  StoreProductResponseSchema,
  StoreProductTagListResponseSchema,
  StoreProductTagResponseSchema,
  StoreProductTypeListResponseSchema,
  StoreProductTypeResponseSchema,
  StoreProductVariantSchema,
  StoreRegionSchema,
  StoreRemoveGiftCardFromCartSchema,
  StoreRequestOrderTransferSchema,
  StoreReturnReasonSchema,
  StoreReturnReasonResponseSchema,
  StoreReturnResponseSchema,
  StoreShippingOptionListResponseSchema,
  StoreShippingOptionResponseSchema,
  StoreStoreCreditAccountResponseSchema,
  StoreStoreCreditAccountsResponseSchema,
  StoreUpdateCustomerSchema,
  StoreUpdateCustomerAddressSchema,
  StoreUpdatePaymentSessionSchema,
  UpdateCartDataSchema,
  InvalidStateErrorResponse,
  InvalidRequestErrorResponse,
  NotFoundErrorResponse,
  _400ErrorResponse,
  _500ErrorResponse,
  UnauthorizedResponse,
} from '../components'

export const storeHandler = new Hono()
  .post(
    '/store/carts',
    describeRoute({
      operationId: 'PostCarts',
      summary: 'Create Cart',
      description: 'Create a cart.',
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = StoreCreateCartSchema
          const M1 = Schema.Struct({
            additional_data: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              }),
            ),
          }).annotate({ description: "The cart's details." })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: "The cart's details." }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/carts/:id',
    describeRoute({
      operationId: 'GetCartsId',
      summary: 'Get a Cart',
      description:
        "Retrieve a cart by its ID. You can expand the cart's relations or select the fields that should be returned.",
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id',
    describeRoute({
      operationId: 'PostCartsId',
      summary: 'Update a Cart',
      description:
        "Update a cart's details. This unsets the payment methods chosen before, and the customer would have to choose them again. Also, if the customer has chosen a shipping method whose option isn't valid for the cart's shipping address anymore, the shipping method will be unset. For example, if the shipping option is valid only in the US geo zone, and the shipping address's country code is `DE`, the shipping method will be unset.",
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ cart: StoreCartSchema }).annotate({
                    description: "The updated cart's details.",
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = UpdateCartDataSchema
          const M1 = Schema.Struct({
            additional_data: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              }),
            ),
          }).annotate({ description: 'The properties to update in the cart item.' })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({ description: 'The properties to update in the cart item.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/complete',
    describeRoute({
      operationId: 'PostCartsIdComplete',
      summary: 'Complete Cart',
      description: 'Complete a cart and place an order.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/checkout/complete-cart',
        description: 'Storefront guide: How to implement cart completion during checkout.',
      },
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      type: Schema.String.pipe(
                        Schema.withDecodingDefault(Effect.succeed('order')),
                      ).annotate({
                        description:
                          'The type of the returned object. In this case, the order is returned because the cart was completed successfully.',
                      }),
                      order: StoreOrderSchema,
                    }).annotate({ description: "The created order's details." }),
                    Schema.Struct({
                      type: Schema.String.pipe(
                        Schema.withDecodingDefault(Effect.succeed('cart')),
                      ).annotate({
                        description:
                          'The type of the returned object. In this case, the cart is returned because an error has occurred.',
                      }),
                      cart: StoreCartSchema,
                      error: Schema.Struct({
                        message: Schema.String.annotate({ description: "The error's message." }),
                        name: Schema.String.annotate({ description: "The error's name." }),
                        type: Schema.String.annotate({
                          description:
                            "The error's type. Can be a [MedusaError type](https://docs.medusajs.com/learn/fundamentals/api-routes/errors#medusaerror-types) or `payment_authorization_error` or `payment_requires_more_error` for payment-related errors.\n",
                        }),
                      }).annotate({ description: "The error's details." }),
                    }).annotate({ description: 'The details of why the cart completion failed.' }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/customer',
    describeRoute({
      operationId: 'PostCartsIdCustomer',
      summary: "Change Cart's Customer to Logged-in Customer",
      description:
        "Change the cart's customer to the currently logged-in customer. This is useful when you create the cart for a guest customer, then they log in with their account.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/cart/update#set-carts-customer',
        description: "Storefront guide: How to set the cart's customer.",
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additional_data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            }),
          ),
        }).annotate({
          description: 'Optional additional data to pass to the underlying workflow.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/gift-cards',
    describeRoute({
      operationId: 'PostCartsIdGiftCards',
      summary: 'Add Gift Card to Cart',
      description: 'Add a Gift Card to a cart',
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreAddGiftCardToCartSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/gift-cards',
    describeRoute({
      operationId: 'DeleteCartsIdGiftCards',
      summary: 'Remove Gift Card from Cart',
      description: 'Remove a Gift Card from a cart.',
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreRemoveGiftCardFromCartSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items',
    describeRoute({
      operationId: 'PostCartsIdLineItems',
      summary: 'Add Line Item to Cart',
      description: 'Add a product variant as a line item in the cart.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/cart/manage-items#add-product-variant-to-cart',
        description: 'Storefront guide: How to add a product variant to the cart.',
      },
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            variant_id: Schema.String.annotate({
              description: 'The ID of the product variant to add as a line item.',
            }),
            quantity: Schema.Number.annotate({ description: "The item's quantity." }),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: "The item's metadata, can hold custom key-value pairs.",
              }),
            ),
          }).annotate({ description: 'The details of the line item to add.' }).fields,
          ...Schema.Struct({
            additional_data: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              }),
            ),
          }).annotate({ description: 'The details of the line item to add.' }).fields,
        }).annotate({ description: 'The details of the line item to add.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items/:line_id',
    describeRoute({
      operationId: 'PostCartsIdLineItemsLine_id',
      summary: 'Update a Line Item in a Cart',
      description: "Update a line item's details in the cart.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/cart/manage-items#update-line-item-in-cart',
        description: "Storefront guide: How to update a cart's line item.",
      },
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, line_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            quantity: Schema.Number.annotate({ description: "The item's quantity." }),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: "The item's metadata, can hold custom key-value pairs.",
              }),
            ),
          }).annotate({ description: 'The details to update in the line item.' }).fields,
          ...Schema.Struct({
            additional_data: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              }),
            ),
          }).annotate({ description: 'The details to update in the line item.' }).fields,
        }).annotate({ description: 'The details to update in the line item.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/line-items/:line_id',
    describeRoute({
      operationId: 'DeleteCartsIdLineItemsLine_id',
      summary: 'Remove Line Item from Cart',
      description: 'Remove a line item from a cart.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/cart/manage-items#remove-line-item-from-cart',
        description: 'Storefront guide: How to remove line item from cart.',
      },
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      id: Schema.String.annotate({
                        description: 'The ID of the deleted line item.',
                      }),
                      object: Schema.String.pipe(
                        Schema.withDecodingDefault(Effect.succeed('line-item')),
                      ).annotate({ description: 'The name of the deleted object.' }),
                      deleted: Schema.Boolean.annotate({
                        description: 'Whether the item was deleted.',
                      }),
                    }).annotate({ description: "The deletion's details." }).fields,
                    ...Schema.Struct({
                      parent: Schema.optionalKey(
                        StoreCartSchema.annotate({
                          description: 'The cart that the item belonged to.',
                        }),
                      ),
                    }).annotate({ description: "The deletion's details." }).fields,
                  }).annotate({ description: "The deletion's details." }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, line_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/promotions',
    describeRoute({
      operationId: 'PostCartsIdPromotions',
      summary: 'Add Promotions to Cart',
      description: 'Add a list of promotions to a cart.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/cart/manage-promotions#add-promotion-to-cart',
        description: 'Storefront guide: How to add a promotion to cart.',
      },
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreCartAddPromotionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/promotions',
    describeRoute({
      operationId: 'DeleteCartsIdPromotions',
      summary: 'Remove Promotions from Cart',
      description: 'Remove a list of promotions from a cart.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/cart/manage-promotions#remove-promotion-from-cart',
        description: 'Storefront guide: How to remove a promotion from cart.',
      },
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ cart: StoreCartSchema }).annotate({
                    description: "The cart's details.",
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreCartRemovePromotionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/shipping-methods',
    describeRoute({
      operationId: 'PostCartsIdShippingMethods',
      summary: 'Add Shipping Method to Cart',
      description:
        "Add a shipping method to a cart. Use this API route when the customer chooses their preferred shipping option.\n\nIf the chosen shipping option's `price_type` is `calculated`, its price is computed by the associated fulfillment provider when it's added to the cart. If the provider fails to calculate the price, this route returns an error.\n",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/checkout/shipping',
        description: 'Storefront guide: How to implement shipping during checkout.',
      },
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = StoreAddCartShippingMethodsBaseSchema
            const M1 = Schema.Struct({
              additional_data: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                }),
              ),
            }).annotate({ description: "The shipping method's details." })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          Schema.Array(StoreAddCartShippingMethodsBaseSchema)
            .annotate({ description: 'An array of shipping methods to add to the cart.' })
            .check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Struct({
                    additional_data: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                      }),
                    ),
                  }).annotate({ description: "The shipping method's details." }),
                )(input),
              ),
            ),
        ]).annotate({ description: "The shipping method's details." }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/store-credits',
    describeRoute({
      operationId: 'PostCartsIdStoreCredits',
      summary: 'Add Store Credit to Cart',
      description: 'Add a Store Credit to a cart',
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreAddStoreCreditsToCartSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/taxes',
    describeRoute({
      operationId: 'PostCartsIdTaxes',
      summary: 'Calculate Cart Taxes',
      description:
        "Calculate the cart's tax lines and amounts.\n\nMedusa recalculates a cart's tax lines automatically on cart changes when the cart's region has `automatic_taxes` enabled, so you typically don't need to use this route. Use this route to force a recalculation, such as when `automatic_taxes` is disabled, which also triggers a fresh calculation from your third-party tax provider, if you use one.",
      tags: ['Carts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCartResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections',
    describeRoute({
      operationId: 'GetCollections',
      summary: 'List Collections',
      description:
        'Retrieve a list of collections. The collections can be filtered by fields such as `handle`. The collections can also be sorted or paginated.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/list',
        description: 'Storefront guide: How to retrieve a list of collections.',
      },
      tags: ['Collections'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      limit: Schema.Number.annotate({
                        description: 'The maximum number of items returned.',
                      }),
                      offset: Schema.Number.annotate({
                        description:
                          'The number of items skipped before retrieving the returned items.',
                      }),
                      count: Schema.Number.annotate({ description: 'The total number of items.' }),
                    }).annotate({ description: 'The paginated list of collections.' }).fields,
                    ...Schema.Struct({
                      collections: Schema.Array(StoreCollectionSchema).annotate({
                        description: "The collection's collections.",
                      }),
                    }).annotate({ description: 'The paginated list of collections.' }).fields,
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's title." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A title.' }))),
              ).annotate({ description: 'Filter by collection titles.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the collection's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the collection's update date." }),
          ),
          handle: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's handle." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A handle.' }))),
              ).annotate({ description: 'Filter by collection handles.' }),
            ]),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the collection's searchable properties.",
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "The collection's ID." })),
                ),
              ).annotate({ description: 'Filter by collection IDs.' }),
            ]),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a collection's external id." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "A collection's external id." }),
                  ),
                ),
              ).annotate({ description: 'Filter by collection external ids.' }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections/:id',
    describeRoute({
      operationId: 'GetCollectionsId',
      summary: 'Get a Collection',
      description:
        "Retrieve a collection by its ID. You can expand the collection's relations or select the fields that should be returned.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/retrieve',
        description: 'Storefront guide: How to retrieve a collection.',
      },
      tags: ['Collections'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCollectionResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies',
    describeRoute({
      operationId: 'GetCurrencies',
      summary: 'List Currencies',
      description:
        'Retrieve a list of currencies. The currencies can be filtered by fields such as `code`. The currencies can also be sorted or paginated.',
      tags: ['Currencies'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCurrencyListResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the currency's searchable properties.",
            }),
          ),
          code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a currency code.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A currency code.' })),
                ),
              ).annotate({ description: 'Filter by currency codes.' }),
            ]),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies/:code',
    describeRoute({
      operationId: 'GetCurrenciesCode',
      summary: 'Get a Currency',
      description:
        "Retrieve a currency by its code. You can expand the currency's relations or select the fields that should be returned.",
      tags: ['Currencies'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCurrencyResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers',
    describeRoute({
      operationId: 'PostCustomers',
      summary: 'Register Customer',
      description:
        'Register a customer. Use the `/auth/customer/emailpass/register` API route first to retrieve the registration token and pass it in the header of the request.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/register',
        description: 'Storefront guide: How to register a customer.',
      },
      tags: ['Customers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCustomerResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreCreateCustomerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me',
    describeRoute({
      operationId: 'GetCustomersMe',
      summary: 'Get Logged-in Customer',
      description:
        "Retrieve the logged-in customer. You can expand the customer's relations or select the fields that should be returned.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/retrieve',
        description: 'Storefront guide: How to retrieve the logged-in customer.',
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
      tags: ['Customers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCustomerResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me',
    describeRoute({
      operationId: 'PostCustomersMe',
      summary: 'Update Customer',
      description: "Update the logged-in customer's details.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/profile',
        description: "Storefront guide: How to edit a customer's profile.",
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
      tags: ['Customers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCustomerResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreUpdateCustomerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses',
    describeRoute({
      operationId: 'GetCustomersMeAddresses',
      summary: "List Customer's Addresses",
      description:
        'Retrieve the addresses of the logged-in customer. The addresses can be filtered by fields such as `country_code`. The addresses can also be sorted or paginated.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/addresses#list-customer-addresses',
        description: "Storefront guide: How to retrieve the logged-in customer's addresses.",
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
      tags: ['Customers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCustomerAddressListResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          city: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a city.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A city.' }))),
              ).annotate({ description: 'Filter by cities.' }),
            ]),
          ),
          postal_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a postal code.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A postal code.' })),
                ),
              ).annotate({ description: 'Filter by postal codes.' }),
            ]),
          ),
          country_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a country code.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A country code.' })),
                ),
              ).annotate({ description: 'Filter by country codes.' }),
            ]),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the address's searchable properties.",
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: "The customer's with deleted." }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses',
    describeRoute({
      operationId: 'PostCustomersMeAddresses',
      summary: 'Create Address for Logged-In Customer',
      description: 'Create an address for the logged-in customer.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/addresses#add-customer-address',
        description: 'Storefront guide: How to create an address for the logged-in customer.',
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
      tags: ['Customers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCustomerResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreCreateCustomerAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses/:address_id',
    describeRoute({
      operationId: 'GetCustomersMeAddressesAddress_id',
      summary: "Get Customer's Address",
      description:
        "Retrieve an address of the logged-in customer. You can expand the address's relations or select the fields that should be returned.",
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
      tags: ['Customers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCustomerAddressResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses/:address_id',
    describeRoute({
      operationId: 'PostCustomersMeAddressesAddress_id',
      summary: "Update Customer's Address",
      description: "Update the logged-in customer's address.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/addresses#edit-an-address',
        description: 'Storefront guide: How to update an address of the logged-in customer.',
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
      tags: ['Customers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreCustomerResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreUpdateCustomerAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/customers/me/addresses/:address_id',
    describeRoute({
      operationId: 'DeleteCustomersMeAddressesAddress_id',
      summary: "Remove Customer's Address",
      description: 'Remove an address of the logged-in customer.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/addresses#delete-customer-address',
        description: "Storefront guide: How to delete a customer's address.",
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
      tags: ['Customers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      id: Schema.String.annotate({ description: "The address's ID." }),
                      object: Schema.String.pipe(
                        Schema.withDecodingDefault(Effect.succeed('address')),
                      ).annotate({ description: 'The name of the deleted object.' }),
                      deleted: Schema.Boolean.annotate({
                        description: 'Whether the address was deleted.',
                      }),
                    }).annotate({ description: "The deletion's details." }).fields,
                    ...Schema.Struct({
                      parent: Schema.optionalKey(
                        StoreCustomerSchema.annotate({
                          description: 'The details of the customer the address belongs to.',
                        }),
                      ),
                    }).annotate({ description: "The deletion's details." }).fields,
                  }).annotate({ description: "The deletion's details." }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/gift-cards/:idOrCode',
    describeRoute({
      operationId: 'GetGiftCardsIdorcode',
      summary: 'Get a Gift Card',
      description:
        "Retrieve a gift card by its ID or code. You can expand the gift card's relations or select the fields that should be returned.",
      tags: ['Gift Cards'],
      responses: {
        '200': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idOrCode: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/locales',
    describeRoute({
      operationId: 'GetLocales',
      summary: 'List Locales',
      description:
        'Retrieve the list of supported locales. You can use this list to allow customers to select their preferred locale in your storefront.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/localization',
        description: 'Learn how to serve localized content in your storefront.',
      },
      tags: ['Locales'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreLocaleListResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders',
    describeRoute({
      operationId: 'GetOrders',
      summary: "List Logged-in Customer's Orders",
      description:
        'Retrieve the orders of the logged-in customer. The orders can be filtered by fields such as `id`. The orders can also be sorted or paginated.',
      tags: ['Orders'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      limit: Schema.Number.annotate({
                        description: 'The maximum number of items returned.',
                      }),
                      offset: Schema.Number.annotate({
                        description:
                          'The number of items skipped before retrieving the returned items.',
                      }),
                      count: Schema.Number.annotate({ description: 'The total number of items.' }),
                    }).annotate({ description: 'The paginated list of orders.' }).fields,
                    ...Schema.Struct({
                      orders: Schema.Array(StoreOrderSchema).annotate({
                        description: "The order's orders.",
                      }),
                    }).annotate({ description: 'The paginated list of orders.' }).fields,
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by an order ID.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'An order ID.' })),
                ),
              ).annotate({ description: 'Filter by order IDs.' }),
            ]),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({ description: "The order's $and." }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({ description: "The order's $or." }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'canceled',
                'requires_action',
                'pending',
                'completed',
                'draft',
                'archived',
              ]).annotate({ description: "The order's status." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
                      'canceled',
                      'requires_action',
                      'pending',
                      'completed',
                      'draft',
                      'archived',
                    ]).annotate({ description: "The status's details." }),
                  ),
                ),
              ).annotate({ description: "The order's status." }),
            ]),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders/:id',
    describeRoute({
      operationId: 'GetOrdersId',
      summary: 'Get an Order',
      description:
        "Retrieve an order by its ID. You can expand the order's relations or select the fields that should be returned. This API route doesn't require customer authentication, so that guest customers can view their order confirmation page after placing an order. To restrict access to this API route, refer to the [Restrict Order Retrieval guide](https://docs.medusajs.com/resources/commerce-modules/order/secure-order-retrieval).",
      tags: ['Orders'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreOrderResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/accept',
    describeRoute({
      operationId: 'PostOrdersIdTransferAccept',
      summary: 'Accept Order Transfer',
      description:
        "Accept an order to be transfered to a customer's account, which was specified when the transfer request was created. The transfer is requested previously either by the customer using the [Request Order Transfer Store API route](https://docs.medusajs.com/api/store#orders_postordersidtransferrequest), or by the admin using the [Request Order Transfer Admin API route](https://docs.medusajs.com/api/admin#orders_postordersidtransferrequest).",
      tags: ['Orders'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreOrderResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreAcceptOrderTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/cancel',
    describeRoute({
      operationId: 'PostOrdersIdTransferCancel',
      summary: 'Cancel Order Transfer',
      description:
        'Cancel an order transfer that the logged-in customer previously requested using the [Request Order Transfer](https://docs.medusajs.com/api/store#orders_postordersidtransferrequest) API route.',
      tags: ['Orders'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreOrderResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/decline',
    describeRoute({
      operationId: 'PostOrdersIdTransferDecline',
      summary: 'Decline Order Transfer',
      description:
        'Decline an order transfer previously requested, typically by the admin user using the [Request Order Transfer Admin API route](https://docs.medusajs.com/api/admin#orders_postordersidtransferrequest).',
      tags: ['Orders'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreOrderResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreDeclineOrderTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/request',
    describeRoute({
      operationId: 'PostOrdersIdTransferRequest',
      summary: 'Request Order Transfer',
      description:
        "Request an order to be transfered to the logged-in customer's account. The transfer is confirmed using the [Accept Order Transfer](https://docs.medusajs.com/api/store#orders_postordersidtransferaccept) API route.",
      tags: ['Orders'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreOrderResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreRequestOrderTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections',
    describeRoute({
      operationId: 'PostPaymentCollections',
      summary: 'Create Payment Collection',
      description:
        "Create a payment collection for a cart. This is used during checkout, where the payment collection holds the cart's payment sessions.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/checkout/payment',
        description: 'Storefront guide: How to implement payment during checkout.',
      },
      tags: ['Payment Collections'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StorePaymentCollectionResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreCreatePaymentCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions',
    describeRoute({
      operationId: 'PostPaymentCollectionsIdPaymentSessions',
      summary: 'Initialize Payment Session of a Payment Collection',
      description:
        "Initialize and add a payment session to a payment collection. This is used during checkout, where you create a payment collection for the cart, then initialize a payment session for the payment provider that the customer chooses.\nIt's highly recommended to have an amount greater than `0` in the payment collection, as some payment providers, such as Stripe, require a non-zero amount to create a payment session. Otherwise, an error will be thrown on the payment provider's side.\nIn cases where you want to create a payment session for a payment collection with an amount of `0`, you can use the Manual System Payment Provider instead of third-party payment providers. The Manual System Payment Provider is built into Medusa and allows you to create payment sessions without interacting with an external payment provider.\nMake sure to configure the Manual System Payment Provider in your store's region. Learn more in the [Manage Region](https://docs.medusajs.com/user-guide/settings/regions#edit-region-details) Merchant Guide.\n",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/checkout/payment',
        description: 'Storefront guide: How to implement payment during checkout.',
      },
      tags: ['Payment Collections'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StorePaymentCollectionResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreInitializePaymentSessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions/:session_id',
    describeRoute({
      operationId: 'PostPaymentCollectionsIdPaymentSessionsSession_id',
      summary: 'Update Payment Session',
      description:
        "Update a payment session's client data, such as payment details collected by the payment provider's checkout component. The data is merged into the session's `data.client`.",
      tags: ['Payment Collections'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StorePaymentCollectionResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, session_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store/publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreUpdatePaymentSessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/payment-providers',
    describeRoute({
      operationId: 'GetPaymentProviders',
      summary: 'List Payment Providers',
      description:
        'Retrieve a list of payment providers. You must provide the `region_id` query parameter to retrieve the payment providers enabled in that region.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/checkout/payment',
        description: 'Storefront guide: How to implement payment during checkout.',
      },
      tags: ['Payment Providers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      limit: Schema.Number.annotate({
                        description: 'The maximum number of items returned.',
                      }),
                      offset: Schema.Number.annotate({
                        description:
                          'The number of items skipped before retrieving the returned items.',
                      }),
                      count: Schema.Number.annotate({ description: 'The total number of items.' }),
                    }).annotate({ description: 'The list of payment providers.' }).fields,
                    ...Schema.Struct({
                      payment_providers: Schema.Array(StorePaymentProviderSchema).annotate({
                        description: 'The list of payment providers.',
                      }),
                    }).annotate({ description: 'The list of payment providers.' }).fields,
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          region_id: Schema.String.annotate({ description: 'Filter by a region ID.' }),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories',
    describeRoute({
      operationId: 'GetProductCategories',
      summary: 'List Product Categories',
      description:
        'Retrieve a list of product categories. The product categories can be filtered by fields such as `id`. The product categories can also be sorted or paginated.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/products/categories/list',
        description: 'Storefront guide: How to retrieve a list of product categories.',
      },
      tags: ['Product Categories'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreProductCategoryListResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the product category's properties.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product category's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product category ID.' })),
                ),
              ).annotate({ description: 'Filter by product category IDs.' }),
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A description.' })),
                ),
              ).annotate({
                description:
                  'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              }),
            ]),
          ),
          handle: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a category's handle." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A handle.' }))),
              ).annotate({ description: 'Filter by category handles.' }),
            ]),
          ),
          parent_category_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'The ID of a category to retrieve its child categories.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product category's ID." })),
                ),
              ).annotate({
                description: 'The ID of categories to retrieve their child categories.',
              }),
            ]),
          ),
          include_ancestors_tree: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
              }),
          ),
          include_descendants_tree: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
              }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the category's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the category's update date." }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({ description: "The product category's $or." }),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a product category name.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product category name.' })),
                ),
              ).annotate({ description: 'Filter by product category names.' }),
            ]),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Filter by a product category's external id.",
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "A product category's external id." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product category external ids.' }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories/:id',
    describeRoute({
      operationId: 'GetProductCategoriesId',
      summary: 'Get a Product Category',
      description:
        "Retrieve a product category by its ID. You can expand the product category's relations or select the fields that should be returned.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/products/categories/retrieve',
        description: 'Storefront guide: How to retrieve a product category.',
      },
      tags: ['Product Categories'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreProductCategoryResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          include_ancestors_tree: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
              }),
          ),
          include_descendants_tree: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
              }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options',
    describeRoute({
      operationId: 'GetProductOptions',
      summary: 'List Product Options',
      description:
        'Retrieve a list of product options. The product options can be filtered by fields such as `id`. The product options can also be sorted or paginated.',
      tags: ['Product Options'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      limit: Schema.Number.annotate({
                        description: 'The maximum number of items returned.',
                      }),
                      offset: Schema.Number.annotate({
                        description: 'The number of items skipped before the returned items.',
                      }),
                      count: Schema.Number.annotate({ description: 'The total number of items.' }),
                      estimate_count: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
                        }),
                      ),
                    }).annotate({ description: 'This list of product options.' }).fields,
                    ...Schema.Struct({
                      product_options: Schema.Array(StoreProductOptionSchema).annotate({
                        description: 'The list of product options.',
                      }),
                    }).annotate({ description: 'This list of product options.' }).fields,
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "A search term to filter the product option's searchable fields.",
            }),
          ),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by the product option's title." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product option title.' })),
                ),
              ).annotate({ description: 'Filter by multiple product option titles.' }),
            ]),
          ),
          is_exclusive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'Filter by whether the product option is exclusive to a product or global.',
              }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a product option's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a product option's update date." }),
          ),
          deleted_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a product option's deletion date." }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: "The product option's with deleted." }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product option's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "The product option's ID." })),
                ),
              ).annotate({ description: 'Filter by product option IDs.' }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options/:id',
    describeRoute({
      operationId: 'GetProductOptionsId',
      summary: 'Get a Product Option',
      description:
        "Retrieve a product option by its ID. You can expand the product option's relations or select the fields that should be returned.",
      tags: ['Product Options'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreProductOptionResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags',
    describeRoute({
      operationId: 'GetProductTags',
      summary: 'List Product Tags',
      description:
        'Retrieve a list of product tags. The product tags can be filtered by fields such as `id`. The product tags can also be sorted or paginated.',
      tags: ['Product Tags'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreProductTagListResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Query to search product tag's searchable fields.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product tag's ID." })),
                ),
              ).annotate({ description: 'Filter by product tag IDs.' }),
            ]),
          ),
          value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's value." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product tag's value." })),
                ),
              ).annotate({ description: 'Filter by product tag values.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the tag's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the tag's update date." }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's external ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "A product tag's external ID." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product tag external IDs.' }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags/:id',
    describeRoute({
      operationId: 'GetProductTagsId',
      summary: 'Get a Product Tag',
      description:
        "Retrieve a product tag by its ID. You can expand the product tag's relations or select the fields that should be returned.",
      tags: ['Product Tags'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreProductTagResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types',
    describeRoute({
      operationId: 'GetProductTypes',
      summary: 'List Product Types',
      description:
        'Retrieve a list of product types. The product types can be filtered by fields such as `id`. The product types can also be sorted or paginated.',
      tags: ['Product Types'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreProductTypeListResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Query to search the product type's searchable fields.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product type's ID." })),
                ),
              ).annotate({ description: 'Filter by product type IDs.' }),
            ]),
          ),
          value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's value." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product type's value." })),
                ),
              ).annotate({ description: 'Filter by product type values.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the type's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the type's update date." }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's external ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "A product type's external ID." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product type external IDs.' }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types/:id',
    describeRoute({
      operationId: 'GetProductTypesId',
      summary: 'Get a Product Type',
      description:
        "Retrieve a product type by its ID. You can expand the product type's relations or select the fields that should be returned.",
      tags: ['Product Types'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreProductTypeResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-variants',
    describeRoute({
      operationId: 'GetProductVariants',
      summary: 'List Product Variants',
      description:
        'Retrieve a list of product variants. The product variants can be filtered by fields such as `id`. The product variants can also be sorted or paginated.',
      tags: ['Product Variants'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      limit: Schema.Number.annotate({
                        description: 'The maximum number of items returned in the list.',
                      }),
                      offset: Schema.Number.annotate({
                        description: 'The number of items skipped before the retrieved list.',
                      }),
                      count: Schema.Number.annotate({
                        description: 'The total number of items available.',
                      }),
                      estimate_count: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
                        }),
                      ),
                    }).annotate({ description: 'The pagination details.' }).fields,
                    ...Schema.Struct({
                      variants: Schema.Array(StoreProductVariantSchema).annotate({
                        description: 'The list of product variants.',
                      }),
                    }).annotate({ description: 'The list of product variants.' }).fields,
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          sku: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product variant's sku." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "The product variant's sku." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product variant skus.' }),
            ]),
          ),
          manage_inventory: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Filter by whether Medusa manages inventory for the product variant.',
              }),
          ),
          allow_backorder: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Filter by whether backorders are allowed for the product variant.',
              }),
          ),
          product_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'Filter by a product ID to retrieve its variants.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "The product's ID." })),
                ),
              ).annotate({ description: 'Filter by product IDs to retrieve their variants.' }),
            ]),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Query to search variants by their searchable fields.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product variant's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: "The product variant's ID." }),
                  ),
                ),
              ).annotate({ description: 'Filter by product variant IDs.' }),
            ]),
          ),
          options: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ description: "The option's value." }),
              ),
              option_id: Schema.optionalKey(
                Schema.String.annotate({ description: "The option's ID." }),
              ),
            }).annotate({ description: "Apply filters on the product variant's options." }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by exact value.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'Filter by exact value.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by not equal to the given value.' }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values included in the given array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values not included in the given array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by not equal to the given value.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than the given value.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than or equal to the given value.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than the given value.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than or equal to the given value.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find overlapping values.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Filter by whether a value exists or not.' }),
              ),
            }).annotate({ description: "Filter by the product variant's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by exact value.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'Filter by exact value.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by not equal to the given value.' }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values included in the given array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values not included in the given array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by not equal to the given value.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than the given value.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than or equal to the given value.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than the given value.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than or equal to the given value.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find overlapping values.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Filter by whether a value exists or not.' }),
              ),
            }).annotate({ description: "Filter by the product variant's last update date." }),
          ),
          deleted_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by exact value.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({ description: 'Filter by exact value.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter by not equal to the given value.' }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values included in the given array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({ description: 'Filter by values not included in the given array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by not equal to the given value.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than the given value.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values greater than or equal to the given value.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than the given value.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values less than or equal to the given value.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find overlapping values.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ).annotate({
                  description: 'Filter to apply on array properties to find contained values.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Filter by whether a value exists or not.' }),
              ),
            }).annotate({ description: "Filter by the product variant's deletion date." }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: "The product variant's with deleted." }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products',
    describeRoute({
      operationId: 'GetProducts',
      summary: 'List Products',
      description:
        "Retrieve a list of products. The products can be filtered by fields such as `id`. The products can also be sorted or paginated.\n\nYou can retrieve the content of the products translated to a specific locale either by passing the `locale` query parameter or by setting the `x-medusa-locale` header to the desired locale code in BCP 47 format. If you don't pass a locale, and your store has a default locale, the default locale will be used.\n\nWith localization, the products' content like title and description will be in the specified locale if a translation is available,  and fallback to the original content otherwise. Learn more in the [Localization](#localization) section.\n",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/products/price',
        description: "Storefront guide: How to retrieve a product variants' prices.",
      },
      tags: ['Products'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreProductListResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the product's searchable properties.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a product ID.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product ID.' })),
                ),
              ).annotate({ description: 'Filter by product IDs.' }),
            ]),
          ),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a title.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.annotate({ description: 'A title.' }))),
              ).annotate({ description: 'Filter by titles.' }),
            ]),
          ),
          handle: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a product handle.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product handle.' })),
                ),
              ).annotate({ description: 'Filter by product handles.' }),
            ]),
          ),
          is_giftcard: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether the product is a gift card.' }),
          ),
          collection_id: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: "Filter by a collection's ID to retrieve the products in it.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
                description: "Storefront guide: Retrieve a collection's products.",
              },
            }),
          ),
          tag_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product tag's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product tag ID.' })),
                ),
              ).annotate({ description: 'Filter by product tag IDs.' }),
            ]),
          ),
          type_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product type's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A product type ID.' })),
                ),
              ).annotate({ description: 'Filter by product type IDs.' }),
            ]),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the product's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ description: 'An exact match.' })),
                    ),
                  ).annotate({ description: 'Filter by multiple exact matches.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The value to match.' })),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'The value not to match.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching this parameter.',
                  }),
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The value to match.' }),
                            ),
                          ),
                        ).annotate({ description: 'Filter by multiple exact matches.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values not matching this parameter.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values in this array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to not match' }),
                          ),
                        ),
                      ).annotate({ description: 'Filter by values not in this array.' }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by values not matching this parameter',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(
                            Schema.Array(
                              Schema.String.annotate({ description: 'The values to not match.' }),
                            ),
                          ),
                        ).annotate({
                          description:
                            'Filter by values not matching the values of this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The value to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.annotate({ description: 'The values to match.' }),
                          ),
                        ),
                      ).annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            'Filter by whether a value for this parameter exists (not `null`).',
                        }),
                    ),
                  }).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'The values to not match.' }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching those in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ description: 'The values to match.' })),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by the product's update date." }),
          ),
          region_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          province: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
              jsonSchemaExamples: ['us-ca'],
              jsonSchemaExternalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          sales_channel_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'The ID of a sales channel to retrieve products in it.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A sales channel's ID." })),
                ),
              ).annotate({
                description: 'The IDs of sales channels to retrieve products in them.',
              }),
            ]),
          ),
          category_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'The ID of a product category to retrieve products in it.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A product category's ID." })),
                ),
              ).annotate({
                description: 'The ID of product categories to retrieve products in them.',
              }),
            ]),
          ),
          variants: Schema.optionalKey(
            Schema.Struct({
              ...Schema.Struct({
                sku: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "The variant's SKU." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: 'A variant SKU.' })),
                      ),
                    ).annotate({ description: "The variant's SKUs." }),
                  ]),
                ),
                manage_inventory: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: "Filter by whether Medusa manages the variant's inventory.",
                    }),
                ),
                allow_backorder: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Filter by whether backorders are allowed for the variant.',
                    }),
                ),
                product_id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's product ID." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.annotate({ description: "A variant's product ID." }),
                        ),
                      ),
                    ).annotate({ description: "Filter by the variant's product IDs." }),
                  ]),
                ),
                q: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Search term to filter the variant's searchable properties.",
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's ID." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: "A variant's ID." })),
                      ),
                    ).annotate({ description: "Filter by the variant's IDs." }),
                  ]),
                ),
                options: Schema.optionalKey(
                  Schema.Struct({
                    value: Schema.optionalKey(
                      Schema.String.annotate({ description: "Filter by the option's value." }),
                    ),
                    option_id: Schema.optionalKey(
                      Schema.String.annotate({ description: "Filter by the option's option ID." }),
                    ),
                  }).annotate({ description: "Filter by the variant's options." }),
                ),
                created_at: Schema.optionalKey(
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by exact value.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({ description: 'Filter by exact value.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by not equal to the given value.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({ description: 'Filter by values included in the given array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description: 'Filter by values not included in the given array.',
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by not equal to the given value.',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than the given value.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than or equal to the given value.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than the given value.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than or equal to the given value.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({ description: 'Filter by whether a value exists or not.' }),
                    ),
                  }).annotate({ description: "The variant's created at." }),
                ),
                updated_at: Schema.optionalKey(
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by exact value.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({ description: 'Filter by exact value.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by not equal to the given value.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({ description: 'Filter by values included in the given array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description: 'Filter by values not included in the given array.',
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by not equal to the given value.',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than the given value.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than or equal to the given value.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than the given value.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than or equal to the given value.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({ description: 'Filter by whether a value exists or not.' }),
                    ),
                  }).annotate({ description: "The variant's updated at." }),
                ),
                deleted_at: Schema.optionalKey(
                  Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                      ).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $eq: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({ description: 'Filter by exact value.' }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({ description: 'Filter by exact value.' }),
                      ]),
                    ),
                    $ne: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by not equal to the given value.',
                      }),
                    ),
                    $in: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({ description: 'Filter by values included in the given array.' }),
                    ),
                    $nin: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description: 'Filter by values not included in the given array.',
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.annotate({
                          description: 'Filter by not equal to the given value.',
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ]),
                    ),
                    $gt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than the given value.',
                      }),
                    ),
                    $gte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values greater than or equal to the given value.',
                      }),
                    ),
                    $lt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than the given value.',
                      }),
                    ),
                    $lte: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter by values less than or equal to the given value.',
                      }),
                    ),
                    $like: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a `like` filter. Useful for strings only.',
                      }),
                    ),
                    $re: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Apply a regex filter. Useful for strings only.',
                      }),
                    ),
                    $ilike: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      }),
                    ),
                    $fulltext: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Filter to apply on full-text properties.',
                      }),
                    ),
                    $overlap: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      }),
                    ),
                    $contains: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $contained: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ).annotate({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      }),
                    ),
                    $exists: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({ description: 'Filter by whether a value exists or not.' }),
                    ),
                  }).annotate({ description: "The variant's deleted at." }),
                ),
                limit: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Limit the number of items returned in the list.',
                      jsonSchemaExternalDocs: { url: '#pagination' },
                    }),
                ),
                offset: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'The number of items to skip when retrieving a list.',
                      jsonSchemaExternalDocs: { url: '#pagination' },
                    }),
                ),
                order: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
                    jsonSchemaExternalDocs: { url: '#pagination' },
                  }),
                ),
                with_deleted: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: "The variant's with deleted." }),
                ),
                fields: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
                    jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
                  }),
                ),
                $and: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                  ).annotate({
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                  ).annotate({
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
              }).annotate({ description: "The product's variants." }).fields,
              ...Schema.Struct({
                sku: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's sku." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: "A variant's sku." })),
                      ),
                    ).annotate({ description: "Filter by the variant's skus." }),
                  ]),
                ),
                ean: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's ean." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: "A variant's ean." })),
                      ),
                    ).annotate({ description: "Filter by the variant's eans." }),
                  ]),
                ),
                upc: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's upc." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ description: "A variant's upc." })),
                      ),
                    ).annotate({ description: "Filter by the variant's upcs." }),
                  ]),
                ),
                barcode: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "Filter by the variant's barcode." }),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.annotate({ description: "A variant's barcode." }),
                        ),
                      ),
                    ).annotate({ description: "Filter by the variant's barcodes." }),
                  ]),
                ),
              }).annotate({ description: 'Filter the products by their variants.' }).fields,
            }),
          ),
          country_code: Schema.optionalKey(
            Schema.String.annotate({ description: "The product's country code." }),
          ),
          cart_id: Schema.optionalKey(
            Schema.String.annotate({ description: "The product's cart id." }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a product's external ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'The external ID.' })),
                ),
              ).annotate({ description: 'Filter by external IDs.' }),
            ]),
          ),
          option_value_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'Filter by a product option value ID to retrieve products that have variants with that option value.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.annotate({ description: 'The product option value ID.' }),
                  ),
                ),
              ).annotate({
                description:
                  'Filter by product option value IDs to retrieve products that have variants with those option values.',
              }),
            ]),
          ),
          option_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  'Filter by a product option ID to retrieve products that have variants with that option.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'The product option ID.' })),
                ),
              ).annotate({
                description:
                  'Filter by product option IDs to retrieve products that have variants with those options.',
              }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products/:id',
    describeRoute({
      operationId: 'GetProductsId',
      summary: 'Get a Product',
      description:
        "Retrieve a product by its ID. You can expand the product's relations or select the fields that should be returned.\n\nYou can retrieve the content of the product translated to a specific locale either by passing the `locale` query parameter or by setting the `x-medusa-locale` header to the desired locale code in BCP 47 format. If you don't pass a locale, and your store has a default locale, the default locale will be used.\n\nWith localization, the product's content like title and description will be in the specified locale if a translation is available,  and fallback to the original content otherwise. Learn more in the [Localization](#localization) section.\n",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/products/price',
        description: "Storefront guide: How to retrieve a product variants' prices.",
      },
      tags: ['Products'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreProductResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          region_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          country_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
            }),
          ),
          province: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
              jsonSchemaExamples: ['us-ca'],
              jsonSchemaExternalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          cart_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions',
    describeRoute({
      operationId: 'GetRegions',
      summary: 'List Regions',
      description:
        'Retrieve a list of regions. The regions can be filtered by fields such as `id`. The regions can also be sorted or paginated.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/regions/list',
        description: 'Storefront guide: How to retrieve a list of regions.',
      },
      tags: ['Regions'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      limit: Schema.Number.annotate({
                        description: 'The maximum number of items returned.',
                      }),
                      offset: Schema.Number.annotate({
                        description:
                          'The number of items skipped before retrieving the returned items.',
                      }),
                      count: Schema.Number.annotate({ description: 'The total number of items.' }),
                    }).annotate({ description: 'The paginated list of regions.' }).fields,
                    ...Schema.Struct({
                      regions: Schema.Array(StoreRegionSchema).annotate({
                        description: 'The list of regions.',
                      }),
                    }).annotate({ description: 'The paginated list of regions.' }).fields,
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: "Search term to filter the region's searchable properties.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "Filter by a region's ID." }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A region's ID." })),
                ),
              ).annotate({ description: 'Filter by region IDs.' }),
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: 'Filter by a region name.' }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: "A region's name." })),
                ),
              ).annotate({ description: 'Filter by region names.' }),
            ]),
          ),
          currency_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'Filter by a currency code to retrieve regions that use that code.',
              }),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.String.annotate({ description: 'A currency code.' })),
                ),
              ).annotate({
                description:
                  'Filter by currency codes to retrieve regions that use one of these codes.',
              }),
            ]),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions/:id',
    describeRoute({
      operationId: 'GetRegionsId',
      summary: 'Get a Region',
      description:
        "Retrieve a region by its ID. You can expand the region's relations or select the fields that should be returned.",
      tags: ['Regions'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ region: StoreRegionSchema }).annotate({
                    description: "The region's details.",
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons',
    describeRoute({
      operationId: 'GetReturnReasons',
      summary: 'List Return Reasons',
      description:
        'Retrieve a list of return reasons. The return reasons can be sorted or paginated.',
      tags: ['Return Reasons'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      limit: Schema.Number.annotate({
                        description: 'The maximum number of items returned.',
                      }),
                      offset: Schema.Number.annotate({
                        description:
                          'The number of items skipped before retrieving the returned items.',
                      }),
                      count: Schema.Number.annotate({ description: 'The total number of items.' }),
                    }).annotate({ description: 'The paginated list of return reasons.' }).fields,
                    ...Schema.Struct({
                      return_reasons: Schema.Array(StoreReturnReasonSchema).annotate({
                        description: 'The list of return reasons.',
                      }),
                    }).annotate({ description: 'The paginated list of return reasons.' }).fields,
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons/:id',
    describeRoute({
      operationId: 'GetReturnReasonsId',
      summary: 'Get a Return Reason',
      description:
        "Retrieve a return reason by its ID. You can expand the return reason's relations or select the fields that should be returned.",
      tags: ['Return Reasons'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreReturnReasonResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/returns',
    describeRoute({
      operationId: 'PostReturns',
      summary: 'Create Return',
      description:
        "Create a return for an order's items. The admin receives the return and process it from their side. This API route doesn't require customer authentication, so that guest customers can request a return for their orders. To restrict access to this API route, refer to the [Restrict Return Creation guide](https://docs.medusajs.com/resources/commerce-modules/order/secure-return-creation).",
      tags: ['Returns'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreReturnResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreCreateReturnSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/search',
    describeRoute({
      operationId: 'PostSearch',
      summary: 'Search Indexes',
      description:
        "Search the indexes that your application exposes to the storefront. An index is only searchable through this route once it's allowed with the `configureStoreSearch` middleware, and a query for any other index is answered with a `404` error. Pass a single query, or a `queries` array to run a batch of queries in one round-trip to the search engine. For an index whose entity is `product`, Medusa also restricts the results to published products in the sales channels of the request's publishable API key.",
      externalDocs: {
        description: 'Learn about the Store Search API route',
        url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/store-search',
      },
      tags: ['Search'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.Array(
                      Schema.Struct({
                        hits: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              description:
                                "The value of the index's primary key for this document. `query.search` uses\nit to hydrate the rest of the entity through `query.graph`.",
                            }),
                            score: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  "The hit's relevance score. It's only returned when the query enables `include_score`.",
                              }),
                            ),
                            document: Schema.Struct({}).annotate({
                              description:
                                'The retrievable fields the search engine returned for this document.',
                            }),
                            highlights: Schema.optionalKey(
                              Schema.Struct({}).annotate({
                                description:
                                  "The highlighted fragments of the matched fields, keyed by each field's dotted path. They're only returned when the query enables `highlight`.",
                              }),
                            ),
                          }).annotate({ description: 'A document matching the query.' }),
                        ).annotate({
                          description:
                            "The documents matching the query, ordered by the query's sort or by relevance.",
                        }),
                        facets: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The computed facets, keyed by the field they were requested on.',
                          }),
                        ),
                        metadata: SearchResultMetadataSchema,
                        provider_metadata: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'Extra details the search provider returned, passed through as-is.',
                          }),
                        ),
                      }).annotate({ description: 'The results of one of the posted queries.' }),
                    ).annotate({
                      description:
                        'The results of the posted queries, in the order they were sent in.',
                    }),
                  }).annotate({ description: 'The results of the search queries.' }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store/publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            queries: Schema.Array(
              Schema.Struct({
                ...Schema.Struct({
                  entity: Schema.String.annotate({
                    description:
                      'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                  }),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ description: "A field's dotted path." }),
                    ).annotate({
                      description:
                        'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                    }),
                  ),
                  filters: Schema.optionalKey(
                    Schema.Struct({
                      ...Schema.Struct({
                        $and: Schema.optionalKey(
                          Schema.Array(Schema.Struct({})).annotate({
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Schema.optionalKey(
                          Schema.Array(Schema.Struct({})).annotate({
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $not: Schema.optionalKey(
                          Schema.Struct({
                            ...Schema.Struct({
                              $and: Schema.optionalKey(
                                Schema.Array(Schema.Struct({})).annotate({
                                  description:
                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                }),
                              ),
                              $or: Schema.optionalKey(
                                Schema.Array(Schema.Struct({})).annotate({
                                  description:
                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                }),
                              ),
                              $not: Schema.optionalKey(
                                Schema.Struct({
                                  ...Schema.Struct({
                                    $and: Schema.optionalKey(
                                      Schema.Array(Schema.Struct({})).annotate({
                                        description:
                                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                      }),
                                    ),
                                    $or: Schema.optionalKey(
                                      Schema.Array(Schema.Struct({})).annotate({
                                        description:
                                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                      }),
                                    ),
                                    $not: Schema.optionalKey(
                                      Schema.Struct({
                                        ...Schema.Struct({
                                          $and: Schema.optionalKey(
                                            Schema.Array(Schema.Struct({})).annotate({
                                              description:
                                                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                            }),
                                          ),
                                          $or: Schema.optionalKey(
                                            Schema.Array(Schema.Struct({})).annotate({
                                              description:
                                                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                            }),
                                          ),
                                          $not: Schema.optionalKey(
                                            Schema.Struct({
                                              ...Schema.Struct({}).annotate({
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              }).fields,
                                              ...Schema.Struct({}).annotate({
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              }).fields,
                                            }),
                                          ),
                                          q: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'The free-text query to match the documents against.',
                                            }),
                                          ),
                                        }).annotate({
                                          description:
                                            'Filter by values not matching the conditions in this parameter.',
                                        }).fields,
                                        ...Schema.Struct({}).annotate({
                                          description:
                                            'Filter by values not matching the conditions in this parameter.',
                                        }).fields,
                                      }),
                                    ),
                                    q: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The free-text query to match the documents against.',
                                      }),
                                    ),
                                  }).annotate({
                                    description:
                                      'Filter by values not matching the conditions in this parameter.',
                                  }).fields,
                                  ...Schema.Struct({}).annotate({
                                    description:
                                      'Filter by values not matching the conditions in this parameter.',
                                  }).fields,
                                }),
                              ),
                              q: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The free-text query to match the documents against.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Filter by values not matching the conditions in this parameter.',
                            }).fields,
                            ...Schema.Struct({}).annotate({
                              description:
                                'Filter by values not matching the conditions in this parameter.',
                            }).fields,
                          }),
                        ),
                        q: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The free-text query to match the documents against.',
                          }),
                        ),
                      }).annotate({
                        description: 'The filters to apply, including the free-text query as `q`.',
                      }).fields,
                      ...Schema.Struct({}).annotate({
                        description: 'The filters to apply, including the free-text query as `q`.',
                      }).fields,
                    }),
                  ),
                  pagination: Schema.optionalKey(SearchPaginationSchema),
                }).annotate({
                  description: "A single query to run against one of the store's search indexes.",
                }).fields,
                ...Schema.Struct({
                  search_options: Schema.optionalKey(SearchOptionsSchema),
                }).annotate({
                  description:
                    'The options changing how the query is matched, scored, and aggregated.',
                }).fields,
              }),
            ).annotate({
              description: 'The queries to run, in the order their results are returned in.',
            }),
          }).annotate({
            description: 'A batch of queries to run in one round-trip to the search engine.',
          }),
          Schema.Struct({
            ...Schema.Struct({
              entity: Schema.String.annotate({
                description:
                  'The name of the index to query, which defaults to the index whose name\nequals the entity.',
              }),
              fields: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ description: "A field's dotted path." }),
                ).annotate({
                  description:
                    'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                }),
              ),
              filters: Schema.optionalKey(
                Schema.Struct({
                  ...Schema.Struct({
                    $and: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $or: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      }),
                    ),
                    $not: Schema.optionalKey(
                      Schema.Struct({
                        ...Schema.Struct({
                          $and: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})).annotate({
                              description:
                                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                            }),
                          ),
                          $or: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})).annotate({
                              description:
                                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                            }),
                          ),
                          $not: Schema.optionalKey(
                            Schema.Struct({
                              ...Schema.Struct({
                                $and: Schema.optionalKey(
                                  Schema.Array(Schema.Struct({})).annotate({
                                    description:
                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $or: Schema.optionalKey(
                                  Schema.Array(Schema.Struct({})).annotate({
                                    description:
                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $not: Schema.optionalKey(
                                  Schema.Struct({
                                    ...Schema.Struct({
                                      $and: Schema.optionalKey(
                                        Schema.Array(Schema.Struct({})).annotate({
                                          description:
                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                        }),
                                      ),
                                      $or: Schema.optionalKey(
                                        Schema.Array(Schema.Struct({})).annotate({
                                          description:
                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                        }),
                                      ),
                                      $not: Schema.optionalKey(
                                        Schema.Struct({
                                          ...Schema.Struct({
                                            $and: Schema.optionalKey(
                                              Schema.Array(Schema.Struct({})).annotate({
                                                description:
                                                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                              }),
                                            ),
                                            $or: Schema.optionalKey(
                                              Schema.Array(Schema.Struct({})).annotate({
                                                description:
                                                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                              }),
                                            ),
                                            $not: Schema.optionalKey(
                                              Schema.Struct({
                                                ...Schema.Struct({}).annotate({
                                                  description:
                                                    'Filter by values not matching the conditions in this parameter.',
                                                }).fields,
                                                ...Schema.Struct({}).annotate({
                                                  description:
                                                    'Filter by values not matching the conditions in this parameter.',
                                                }).fields,
                                              }),
                                            ),
                                            q: Schema.optionalKey(
                                              Schema.String.annotate({
                                                description:
                                                  'The free-text query to match the documents against.',
                                              }),
                                            ),
                                          }).annotate({
                                            description:
                                              'Filter by values not matching the conditions in this parameter.',
                                          }).fields,
                                          ...Schema.Struct({}).annotate({
                                            description:
                                              'Filter by values not matching the conditions in this parameter.',
                                          }).fields,
                                        }),
                                      ),
                                      q: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'The free-text query to match the documents against.',
                                        }),
                                      ),
                                    }).annotate({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }).fields,
                                    ...Schema.Struct({}).annotate({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }).fields,
                                  }),
                                ),
                                q: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The free-text query to match the documents against.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              }).fields,
                              ...Schema.Struct({}).annotate({
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              }).fields,
                            }),
                          ),
                          q: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The free-text query to match the documents against.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }).fields,
                        ...Schema.Struct({}).annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }).fields,
                      }),
                    ),
                    q: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The free-text query to match the documents against.',
                      }),
                    ),
                  }).annotate({
                    description: 'The filters to apply, including the free-text query as `q`.',
                  }).fields,
                  ...Schema.Struct({}).annotate({
                    description: 'The filters to apply, including the free-text query as `q`.',
                  }).fields,
                }),
              ),
              pagination: Schema.optionalKey(SearchPaginationSchema),
            }).annotate({
              description: "A single query to run against one of the store's search indexes.",
            }).fields,
            ...Schema.Struct({ search_options: Schema.optionalKey(SearchOptionsSchema) }).annotate({
              description: 'The options changing how the query is matched, scored, and aggregated.',
            }).fields,
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/shipping-options',
    describeRoute({
      operationId: 'GetShippingOptions',
      summary: 'List Shipping Options for Cart',
      description:
        "Retrieve a list of shipping options for a cart. The cart's ID is set in the required `cart_id` query parameter.\n\nThe shipping options also be sorted or paginated.\n\nFor a shipping option whose `price_type` is `calculated`, the returned `amount` isn't reliable, as its price is computed on the fly by the fulfillment provider. To retrieve its price, use the [Calculate Shipping Option Price API route](https://docs.medusajs.com/api/store#shipping-options_postshippingoptionsidcalculate).\n",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/checkout/shipping',
        description: 'Storefront guide: How to implement shipping during checkout.',
      },
      tags: ['Shipping Options'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreShippingOptionListResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          cart_id: Schema.String.annotate({
            description: 'The ID of the cart to retrieve its shipping options.',
          }),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          is_return: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether the shipping option can be used for returns.' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/shipping-options/:id/calculate',
    describeRoute({
      operationId: 'PostShippingOptionsIdCalculate',
      summary: 'Calculate Shipping Option Price',
      description:
        "Calculate the price of a shipping option in a cart. Use this API route for shipping options whose `price_type` is `calculated`, as their price isn't stored but computed on the fly by the associated fulfillment provider against the cart.\n\nIf the fulfillment provider fails to calculate the price, this route returns an error.\n",
      tags: ['Shipping Options'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreShippingOptionResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cart_id: Schema.String.annotate({
            description: 'The ID of the cart the shipping option is used in.',
          }),
          data: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "Custom data that's useful for the fulfillment provider to calculate the price.",
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
              },
            }),
          ),
        }).annotate({ description: "The calculation's details." }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts',
    describeRoute({
      operationId: 'GetStoreCreditAccounts',
      summary: "List Customer's Store Credit Accounts",
      description:
        "Retrieve the logged-in customer's store credit accounts. The store credit accounts can be filtered by fields such as `id`. The store credit accounts can also be sorted or paginated.",
      tags: ['Store Credit Accounts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreStoreCreditAccountsResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_code: Schema.optionalKey(
            Schema.String.annotate({
              description: "Filter by the store credit account's currency code.",
              jsonSchemaExamples: ['usd'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a store credit account's creation date." }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              $and: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $or: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.Struct({}))),
                ).annotate({
                  description:
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                }),
              ),
              $eq: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({ description: 'Filter by an exact match.' }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Filter by an exact match.' }),
                      ),
                    ),
                  ).annotate({ description: 'Filter by an exact match.' }),
                ]),
              ),
              $ne: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Filter by values not equal to this parameter.',
                }),
              ),
              $in: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({ description: 'Filter by values in this array.' }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values in this array.' }),
              ),
              $nin: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter by values not in this array.',
                      }),
                    ),
                  ),
                ).annotate({ description: 'Filter by values not in this array.' }),
              ),
              $not: Schema.optionalKey(
                Schema.Union([
                  Schema.String.annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Struct({}).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.annotate({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                      ),
                    ),
                  ).annotate({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                ]),
              ),
              $gt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $gte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lt: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                }),
              ),
              $lte: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                }),
              ),
              $like: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a `like` filter. Useful for strings only.',
                }),
              ),
              $re: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a regex filter. Useful for strings only.',
                }),
              ),
              $ilike: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                }),
              ),
              $fulltext: Schema.optionalKey(
                Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
              ),
              $overlap: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that have overlapping values with this parameter.',
                }),
              ),
              $contains: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain some of the values of this parameter.',
                }),
              ),
              $contained: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.annotate({
                        description: 'Filter arrays that contain all values of this parameter.',
                      }),
                    ),
                  ),
                ).annotate({
                  description: 'Filter arrays that contain all values of this parameter.',
                }),
              ),
              $exists: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Filter by whether a value for this parameter exists (not `null`).',
                  }),
              ),
            }).annotate({ description: "Filter by a store credit account's update date." }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'Limit the number of items returned in the list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description: 'The number of items to skip when retrieving a list.',
                jsonSchemaExternalDocs: { url: '#pagination' },
              }),
          ),
          order: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              jsonSchemaExternalDocs: { url: '#pagination' },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              jsonSchemaExternalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Struct({}))),
            ).annotate({
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          with_deleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Whether to include deleted records in the result.' }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/store-credit-accounts/claim',
    describeRoute({
      operationId: 'PostStoreCreditAccountsClaim',
      summary: 'Claim a Store Credit Account',
      description:
        'Claim a store credit account as the logged-in customer. The store credit account must not belong to another customer, and it must have amount available to claim. This is typically used to claim anonymous store credit accounts, such as those created for guest users or through gift cards.',
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
      tags: ['Store Credit Accounts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(StoreClaimStoreCreditAccountResponseSchema),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StoreClaimStoreCreditAccountParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts/:id',
    describeRoute({
      operationId: 'GetStoreCreditAccountsId',
      summary: "Get Customer's Store Credit Account",
      description:
        "Retrieve logged-in customer's store credit account by its ID. You can expand the store credit account's relations or select the fields that should be returned.",
      tags: ['Store Credit Accounts'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoreStoreCreditAccountResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-publishable-api-key': Schema.String.annotate({
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/store#publishable-api-key',
            },
          }),
          'x-medusa-locale': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['en-US'],
              jsonSchemaExternalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
