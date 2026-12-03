import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Intersect(
          [
            StoreCreateCartSchema,
            Type.Object(
              {
                additional_data: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    },
                  ),
                ),
              },
              { description: "The cart's details." },
            ),
          ],
          { description: "The cart's details." },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
                toStandardSchemaV1(
                  Type.Object(
                    { cart: StoreCartSchema },
                    { description: "The updated cart's details." },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Intersect(
          [
            UpdateCartDataSchema,
            Type.Object(
              {
                additional_data: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    },
                  ),
                ),
              },
              { description: 'The properties to update in the cart item.' },
            ),
          ],
          { description: 'The properties to update in the cart item.' },
        ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object(
                      {
                        type: Type.Optional(
                          Type.String({
                            description:
                              'The type of the returned object. In this case, the order is returned because the cart was completed successfully.',
                            default: 'order',
                          }),
                        ),
                        order: StoreOrderSchema,
                      },
                      { description: "The created order's details." },
                    ),
                    Type.Object(
                      {
                        type: Type.Optional(
                          Type.String({
                            description:
                              'The type of the returned object. In this case, the cart is returned because an error has occurred.',
                            default: 'cart',
                          }),
                        ),
                        cart: StoreCartSchema,
                        error: Type.Object(
                          {
                            message: Type.String({ description: "The error's message." }),
                            name: Type.String({ description: "The error's name." }),
                            type: Type.String({
                              description:
                                "The error's type. Can be a [MedusaError type](https://docs.medusajs.com/learn/fundamentals/api-routes/errors#medusaerror-types) or `payment_authorization_error` or `payment_requires_more_error` for payment-related errors.\n",
                            }),
                          },
                          { description: "The error's details." },
                        ),
                      },
                      { description: 'The details of why the cart completion failed.' },
                    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object(
          {
            additional_data: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                },
              ),
            ),
          },
          { description: 'Optional additional data to pass to the underlying workflow.' },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreAddGiftCardToCartSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreRemoveGiftCardFromCartSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Intersect(
          [
            Type.Object(
              {
                variant_id: Type.String({
                  description: 'The ID of the product variant to add as a line item.',
                }),
                quantity: Type.Number({ description: "The item's quantity." }),
                metadata: Type.Optional(
                  Type.Object(
                    {},
                    { description: "The item's metadata, can hold custom key-value pairs." },
                  ),
                ),
              },
              { description: 'The details of the line item to add.' },
            ),
            Type.Object(
              {
                additional_data: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    },
                  ),
                ),
              },
              { description: 'The details of the line item to add.' },
            ),
          ],
          { description: 'The details of the line item to add.' },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), line_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Intersect(
          [
            Type.Object(
              {
                quantity: Type.Number({ description: "The item's quantity." }),
                metadata: Type.Optional(
                  Type.Object(
                    {},
                    { description: "The item's metadata, can hold custom key-value pairs." },
                  ),
                ),
              },
              { description: 'The details to update in the line item.' },
            ),
            Type.Object(
              {
                additional_data: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    },
                  ),
                ),
              },
              { description: 'The details to update in the line item.' },
            ),
          ],
          { description: 'The details to update in the line item.' },
        ),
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
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          id: Type.String({ description: 'The ID of the deleted line item.' }),
                          object: Type.Optional(
                            Type.String({
                              description: 'The name of the deleted object.',
                              default: 'line-item',
                            }),
                          ),
                          deleted: Type.Boolean({ description: 'Whether the item was deleted.' }),
                        },
                        { description: "The deletion's details." },
                      ),
                      Type.Object(
                        { parent: Type.Optional(StoreCartSchema) },
                        { description: "The deletion's details." },
                      ),
                    ],
                    { description: "The deletion's details." },
                  ),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), line_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreCartAddPromotionSchema)),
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
                toStandardSchemaV1(
                  Type.Object({ cart: StoreCartSchema }, { description: "The cart's details." }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreCartRemovePromotionSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Union(
          [
            Type.Intersect([
              StoreAddCartShippingMethodsBaseSchema,
              Type.Object(
                {
                  additional_data: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                      },
                    ),
                  ),
                },
                { description: "The shipping method's details." },
              ),
            ]),
            Type.Intersect([
              Type.Array(StoreAddCartShippingMethodsBaseSchema, {
                description: 'An array of shipping methods to add to the cart.',
              }),
              Type.Object(
                {
                  additional_data: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                      },
                    ),
                  ),
                },
                { description: "The shipping method's details." },
              ),
            ]),
          ],
          { description: "The shipping method's details." },
        ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreAddStoreCreditsToCartSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreCartResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        limit: Type.Number({
                          description: 'The maximum number of items returned.',
                        }),
                        offset: Type.Number({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                        count: Type.Number({ description: 'The total number of items.' }),
                      },
                      { description: 'The paginated list of collections.' },
                    ),
                    Type.Object(
                      {
                        collections: Type.Array(StoreCollectionSchema, {
                          description: "The collection's collections.",
                        }),
                      },
                      { description: 'The paginated list of collections.' },
                    ),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          title: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a collection's title." }),
              Type.Array(Type.String({ description: 'A title.' }), {
                description: 'Filter by collection titles.',
              }),
            ]),
          ),
          created_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the collection's creation date." },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the collection's update date." },
            ),
          ),
          handle: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a collection's handle." }),
              Type.Array(Type.String({ description: 'A handle.' }), {
                description: 'Filter by collection handles.',
              }),
            ]),
          ),
          q: Type.Optional(
            Type.String({
              description: "Search term to filter the collection's searchable properties.",
            }),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a collection's ID." }),
              Type.Array(Type.String({ description: "The collection's ID." }), {
                description: 'Filter by collection IDs.',
              }),
            ]),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a collection's external id." }),
              Type.Array(Type.String({ description: "A collection's external id." }), {
                description: 'Filter by collection external ids.',
              }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreCollectionResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreCurrencyListResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Type.Optional(
            Type.String({
              description: "Search term to filter the currency's searchable properties.",
            }),
          ),
          code: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a currency code.' }),
              Type.Array(Type.String({ description: 'A currency code.' }), {
                description: 'Filter by currency codes.',
              }),
            ]),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreCurrencyResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ code: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreCustomerResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreCreateCustomerSchema)),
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
              schema: resolver(toStandardSchemaV1(StoreCustomerResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreCustomerResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreUpdateCustomerSchema)),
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
              schema: resolver(toStandardSchemaV1(StoreCustomerAddressListResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          city: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a city.' }),
              Type.Array(Type.String({ description: 'A city.' }), {
                description: 'Filter by cities.',
              }),
            ]),
          ),
          postal_code: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a postal code.' }),
              Type.Array(Type.String({ description: 'A postal code.' }), {
                description: 'Filter by postal codes.',
              }),
            ]),
          ),
          country_code: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a country code.' }),
              Type.Array(Type.String({ description: 'A country code.' }), {
                description: 'Filter by country codes.',
              }),
            ]),
          ),
          q: Type.Optional(
            Type.String({
              description: "Search term to filter the address's searchable properties.",
            }),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              externalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreCustomerResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreCreateCustomerAddressSchema)),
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
              schema: resolver(toStandardSchemaV1(StoreCustomerAddressResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ address_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreCustomerResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ address_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreUpdateCustomerAddressSchema)),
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
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          id: Type.String({ description: "The address's ID." }),
                          object: Type.Optional(
                            Type.String({
                              description: 'The name of the deleted object.',
                              default: 'address',
                            }),
                          ),
                          deleted: Type.Boolean({
                            description: 'Whether the address was deleted.',
                          }),
                        },
                        { description: "The deletion's details." },
                      ),
                      Type.Object(
                        { parent: Type.Optional(StoreCustomerSchema) },
                        { description: "The deletion's details." },
                      ),
                    ],
                    { description: "The deletion's details." },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ address_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
    validator('param', toStandardSchemaV1(Type.Object({ idOrCode: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreLocaleListResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        limit: Type.Number({
                          description: 'The maximum number of items returned.',
                        }),
                        offset: Type.Number({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                        count: Type.Number({ description: 'The total number of items.' }),
                      },
                      { description: 'The paginated list of orders.' },
                    ),
                    Type.Object(
                      {
                        orders: Type.Array(StoreOrderSchema, {
                          description: "The order's orders.",
                        }),
                      },
                      { description: 'The paginated list of orders.' },
                    ),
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
      security: [{ cookie_auth: [] }, { jwt_token: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          id: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by an order ID.' }),
              Type.Array(Type.String({ description: 'An order ID.' }), {
                description: 'Filter by order IDs.',
              }),
            ]),
          ),
          $and: Type.Optional(Type.Array(Type.Object({}), { description: "The order's $and." })),
          $or: Type.Optional(Type.Array(Type.Object({}), { description: "The order's $or." })),
          status: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('canceled'),
                  Type.Literal('requires_action'),
                  Type.Literal('pending'),
                  Type.Literal('completed'),
                  Type.Literal('draft'),
                  Type.Literal('archived'),
                ],
                { description: "The order's status." },
              ),
              Type.Array(
                Type.Union(
                  [
                    Type.Literal('canceled'),
                    Type.Literal('requires_action'),
                    Type.Literal('pending'),
                    Type.Literal('completed'),
                    Type.Literal('draft'),
                    Type.Literal('archived'),
                  ],
                  { description: "The status's details." },
                ),
                { description: "The order's status." },
              ),
            ]),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreOrderResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreOrderResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreAcceptOrderTransferSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreOrderResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreOrderResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreDeclineOrderTransferSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreOrderResponseSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreRequestOrderTransferSchema)),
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
              schema: resolver(toStandardSchemaV1(StorePaymentCollectionResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreCreatePaymentCollectionSchema)),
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
              schema: resolver(toStandardSchemaV1(StorePaymentCollectionResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreInitializePaymentSessionSchema)),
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
              schema: resolver(toStandardSchemaV1(StorePaymentCollectionResponseSchema)),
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
      toStandardSchemaV1(Type.Object({ id: Type.String(), session_id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store/publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreUpdatePaymentSessionSchema)),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        limit: Type.Number({
                          description: 'The maximum number of items returned.',
                        }),
                        offset: Type.Number({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                        count: Type.Number({ description: 'The total number of items.' }),
                      },
                      { description: 'The list of payment providers.' },
                    ),
                    Type.Object(
                      {
                        payment_providers: Type.Array(StorePaymentProviderSchema, {
                          description: 'The list of payment providers.',
                        }),
                      },
                      { description: 'The list of payment providers.' },
                    ),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          region_id: Type.String({ description: 'Filter by a region ID.' }),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreProductCategoryListResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Type.Optional(
            Type.String({
              description: "Search term to filter the product category's properties.",
            }),
          ),
          id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product category's ID." }),
              Type.Array(Type.String({ description: 'A product category ID.' }), {
                description: 'Filter by product category IDs.',
              }),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
              }),
              Type.Array(Type.String({ description: 'A description.' }), {
                description:
                  'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              }),
            ]),
          ),
          handle: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a category's handle." }),
              Type.Array(Type.String({ description: 'A handle.' }), {
                description: 'Filter by category handles.',
              }),
            ]),
          ),
          parent_category_id: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The ID of a category to retrieve its child categories.',
              }),
              Type.Array(Type.String({ description: "A product category's ID." }), {
                description: 'The ID of categories to retrieve their child categories.',
              }),
            ]),
          ),
          include_ancestors_tree: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_descendants_tree: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the category's creation date." },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the category's update date." },
            ),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), { description: "The product category's $or." }),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a product category name.' }),
              Type.Array(Type.String({ description: 'A product category name.' }), {
                description: 'Filter by product category names.',
              }),
            ]),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product category's external id." }),
              Type.Array(Type.String({ description: "A product category's external id." }), {
                description: 'Filter by product category external ids.',
              }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreProductCategoryResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          include_ancestors_tree: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_descendants_tree: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        limit: Type.Number({
                          description: 'The maximum number of items returned.',
                        }),
                        offset: Type.Number({
                          description: 'The number of items skipped before the returned items.',
                        }),
                        count: Type.Number({ description: 'The total number of items.' }),
                        estimate_count: Type.Optional(
                          Type.Number({
                            description:
                              'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
                          }),
                        ),
                      },
                      { description: 'This list of product options.' },
                    ),
                    Type.Object(
                      {
                        product_options: Type.Array(StoreProductOptionSchema, {
                          description: 'The list of product options.',
                        }),
                      },
                      { description: 'This list of product options.' },
                    ),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          q: Type.Optional(
            Type.String({
              description: "A search term to filter the product option's searchable fields.",
            }),
          ),
          title: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by the product option's title." }),
              Type.Array(Type.String({ description: 'A product option title.' }), {
                description: 'Filter by multiple product option titles.',
              }),
            ]),
          ),
          is_exclusive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
                      description: 'Filter by an exact match.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                    Type.Object(
                      {},
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(
                      Type.String({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    },
                  ),
                ),
                $contains: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    },
                  ),
                ),
                $contained: Type.Optional(
                  Type.Array(
                    Type.String({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                    { description: 'Filter arrays that contain all values of this parameter.' },
                  ),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by a product option's creation date." },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
                      description: 'Filter by an exact match.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                    Type.Object(
                      {},
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(
                      Type.String({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    },
                  ),
                ),
                $contains: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    },
                  ),
                ),
                $contained: Type.Optional(
                  Type.Array(
                    Type.String({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                    { description: 'Filter arrays that contain all values of this parameter.' },
                  ),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by a product option's update date." },
            ),
          ),
          deleted_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
                      description: 'Filter by an exact match.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                    Type.Object(
                      {},
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(
                      Type.String({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    },
                  ),
                ),
                $contains: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    },
                  ),
                ),
                $contained: Type.Optional(
                  Type.Array(
                    Type.String({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                    { description: 'Filter arrays that contain all values of this parameter.' },
                  ),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by a product option's deletion date." },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              externalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product option's ID." }),
              Type.Array(Type.String({ description: "The product option's ID." }), {
                description: 'Filter by product option IDs.',
              }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreProductOptionResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreProductTagListResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              externalDocs: { url: '#pagination' },
            }),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Type.Optional(
            Type.String({ description: "Query to search product tag's searchable fields." }),
          ),
          id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product tag's ID." }),
              Type.Array(Type.String({ description: "A product tag's ID." }), {
                description: 'Filter by product tag IDs.',
              }),
            ]),
          ),
          value: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product tag's value." }),
              Type.Array(Type.String({ description: "A product tag's value." }), {
                description: 'Filter by product tag values.',
              }),
            ]),
          ),
          created_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the tag's creation date." },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the tag's update date." },
            ),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product tag's external ID." }),
              Type.Array(Type.String({ description: "A product tag's external ID." }), {
                description: 'Filter by product tag external IDs.',
              }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreProductTagResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreProductTypeListResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              externalDocs: { url: '#pagination' },
            }),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Type.Optional(
            Type.String({ description: "Query to search the product type's searchable fields." }),
          ),
          id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product type's ID." }),
              Type.Array(Type.String({ description: "A product type's ID." }), {
                description: 'Filter by product type IDs.',
              }),
            ]),
          ),
          value: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product type's value." }),
              Type.Array(Type.String({ description: "A product type's value." }), {
                description: 'Filter by product type values.',
              }),
            ]),
          ),
          created_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the type's creation date." },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the type's update date." },
            ),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product type's external ID." }),
              Type.Array(Type.String({ description: "A product type's external ID." }), {
                description: 'Filter by product type external IDs.',
              }),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreProductTypeResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        limit: Type.Number({
                          description: 'The maximum number of items returned in the list.',
                        }),
                        offset: Type.Number({
                          description: 'The number of items skipped before the retrieved list.',
                        }),
                        count: Type.Number({ description: 'The total number of items available.' }),
                        estimate_count: Type.Optional(
                          Type.Number({
                            description:
                              'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
                          }),
                        ),
                      },
                      { description: 'The pagination details.' },
                    ),
                    Type.Object(
                      {
                        variants: Type.Array(StoreProductVariantSchema, {
                          description: 'The list of product variants.',
                        }),
                      },
                      { description: 'The list of product variants.' },
                    ),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          sku: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product variant's sku." }),
              Type.Array(Type.String({ description: "The product variant's sku." }), {
                description: 'Filter by product variant skus.',
              }),
            ]),
          ),
          manage_inventory: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_backorder: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          product_id: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a product ID to retrieve its variants.' }),
              Type.Array(Type.String({ description: "The product's ID." }), {
                description: 'Filter by product IDs to retrieve their variants.',
              }),
            ]),
          ),
          q: Type.Optional(
            Type.String({ description: 'Query to search variants by their searchable fields.' }),
          ),
          id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product variant's ID." }),
              Type.Array(Type.String({ description: "The product variant's ID." }), {
                description: 'Filter by product variant IDs.',
              }),
            ]),
          ),
          options: Type.Optional(
            Type.Object(
              {
                value: Type.Optional(Type.String({ description: "The option's value." })),
                option_id: Type.Optional(Type.String({ description: "The option's ID." })),
              },
              { description: "Apply filters on the product variant's options." },
            ),
          ),
          created_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by exact value.' }),
                    Type.Array(Type.String(), { description: 'Filter by exact value.' }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by not equal to the given value.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter by values included in the given array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter by values not included in the given array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by not equal to the given value.' }),
                    Type.Object(
                      {},
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String(), {
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({ description: 'Filter by values greater than the given value.' }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description: 'Filter by values greater than or equal to the given value.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({ description: 'Filter by values less than the given value.' }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description: 'Filter by values less than or equal to the given value.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter to apply on array properties to find overlapping values.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter to apply on array properties to find contained values.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter to apply on array properties to find contained values.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the product variant's creation date." },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by exact value.' }),
                    Type.Array(Type.String(), { description: 'Filter by exact value.' }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by not equal to the given value.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter by values included in the given array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter by values not included in the given array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by not equal to the given value.' }),
                    Type.Object(
                      {},
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String(), {
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({ description: 'Filter by values greater than the given value.' }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description: 'Filter by values greater than or equal to the given value.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({ description: 'Filter by values less than the given value.' }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description: 'Filter by values less than or equal to the given value.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter to apply on array properties to find overlapping values.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter to apply on array properties to find contained values.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter to apply on array properties to find contained values.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the product variant's last update date." },
            ),
          ),
          deleted_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by exact value.' }),
                    Type.Array(Type.String(), { description: 'Filter by exact value.' }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by not equal to the given value.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter by values included in the given array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter by values not included in the given array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by not equal to the given value.' }),
                    Type.Object(
                      {},
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String(), {
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({ description: 'Filter by values greater than the given value.' }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description: 'Filter by values greater than or equal to the given value.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({ description: 'Filter by values less than the given value.' }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description: 'Filter by values less than or equal to the given value.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter to apply on array properties to find overlapping values.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter to apply on array properties to find contained values.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Filter to apply on array properties to find contained values.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the product variant's deletion date." },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              externalDocs: { url: '#pagination' },
            }),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreProductListResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          q: Type.Optional(
            Type.String({
              description: "Search term to filter the product's searchable properties.",
            }),
          ),
          id: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a product ID.' }),
              Type.Array(Type.String({ description: 'A product ID.' }), {
                description: 'Filter by product IDs.',
              }),
            ]),
          ),
          title: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a title.' }),
              Type.Array(Type.String({ description: 'A title.' }), {
                description: 'Filter by titles.',
              }),
            ]),
          ),
          handle: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a product handle.' }),
              Type.Array(Type.String({ description: 'A product handle.' }), {
                description: 'Filter by product handles.',
              }),
            ]),
          ),
          is_giftcard: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          collection_id: Type.Optional(
            Type.Any({
              description: "Filter by a collection's ID to retrieve the products in it.",
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
                description: "Storefront guide: Retrieve a collection's products.",
              },
            }),
          ),
          tag_id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product tag's ID." }),
              Type.Array(Type.String({ description: 'A product tag ID.' }), {
                description: 'Filter by product tag IDs.',
              }),
            ]),
          ),
          type_id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product type's ID." }),
              Type.Array(Type.String({ description: 'A product type ID.' }), {
                description: 'Filter by product type IDs.',
              }),
            ]),
          ),
          created_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the product's creation date." },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'An exact match.' }), {
                      description: 'Filter by multiple exact matches.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'The value to match.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'The value not to match.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by values not matching this parameter.' }),
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by an exact match.' }),
                            Type.Array(Type.String({ description: 'The value to match.' }), {
                              description: 'Filter by multiple exact matches.',
                            }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({
                            description: 'Filter by values not matching this parameter.',
                          }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description: 'Filter by values in this array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to not match' }), {
                            description: 'Filter by values not in this array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Filter by values not matching this parameter',
                            }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String({ description: 'The values to not match.' }), {
                              description:
                                'Filter by values not matching the values of this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String({ description: 'The value to match.' }), {
                            description:
                              'Filter arrays that have overlapping values with this parameter.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description:
                              'Filter arrays that contain some of the values of this parameter.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String({ description: 'The values to match.' }), {
                            description: 'Filter arrays that contain all values of this parameter.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(Type.String({ description: 'The values to not match.' }), {
                      description: 'Filter by values not matching those in this parameter.',
                    }),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                ),
                $contains: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                ),
                $contained: Type.Optional(
                  Type.Array(Type.String({ description: 'The values to match.' }), {
                    description: 'Filter arrays that contain all values of this parameter.',
                  }),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by the product's update date." },
            ),
          ),
          region_id: Type.Optional(
            Type.String({
              description:
                "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          province: Type.Optional(
            Type.String({
              description:
                'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          sales_channel_id: Type.Optional(
            Type.Union([
              Type.String({ description: 'The ID of a sales channel to retrieve products in it.' }),
              Type.Array(Type.String({ description: "A sales channel's ID." }), {
                description: 'The IDs of sales channels to retrieve products in them.',
              }),
            ]),
          ),
          category_id: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The ID of a product category to retrieve products in it.',
              }),
              Type.Array(Type.String({ description: "A product category's ID." }), {
                description: 'The ID of product categories to retrieve products in them.',
              }),
            ]),
          ),
          variants: Type.Optional(
            Type.Intersect([
              Type.Object(
                {
                  sku: Type.Optional(
                    Type.Union([
                      Type.String({ description: "The variant's SKU." }),
                      Type.Array(Type.String({ description: 'A variant SKU.' }), {
                        description: "The variant's SKUs.",
                      }),
                    ]),
                  ),
                  manage_inventory: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  allow_backorder: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  product_id: Type.Optional(
                    Type.Union([
                      Type.String({ description: "Filter by the variant's product ID." }),
                      Type.Array(Type.String({ description: "A variant's product ID." }), {
                        description: "Filter by the variant's product IDs.",
                      }),
                    ]),
                  ),
                  q: Type.Optional(
                    Type.String({
                      description: "Search term to filter the variant's searchable properties.",
                    }),
                  ),
                  id: Type.Optional(
                    Type.Union([
                      Type.String({ description: "Filter by the variant's ID." }),
                      Type.Array(Type.String({ description: "A variant's ID." }), {
                        description: "Filter by the variant's IDs.",
                      }),
                    ]),
                  ),
                  options: Type.Optional(
                    Type.Object(
                      {
                        value: Type.Optional(
                          Type.String({ description: "Filter by the option's value." }),
                        ),
                        option_id: Type.Optional(
                          Type.String({ description: "Filter by the option's option ID." }),
                        ),
                      },
                      { description: "Filter by the variant's options." },
                    ),
                  ),
                  created_at: Type.Optional(
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by exact value.' }),
                            Type.Array(Type.String(), { description: 'Filter by exact value.' }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({ description: 'Filter by not equal to the given value.' }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Filter by values included in the given array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Filter by values not included in the given array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by not equal to the given value.' }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String(), {
                              description:
                                'Filter by values not matching the conditions in this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description: 'Filter by values greater than the given value.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to the given value.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description: 'Filter by values less than the given value.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description: 'Filter by values less than or equal to the given value.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Filter to apply on array properties to find overlapping values.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Filter to apply on array properties to find contained values.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Filter to apply on array properties to find contained values.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { description: "The variant's created at." },
                    ),
                  ),
                  updated_at: Type.Optional(
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by exact value.' }),
                            Type.Array(Type.String(), { description: 'Filter by exact value.' }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({ description: 'Filter by not equal to the given value.' }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Filter by values included in the given array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Filter by values not included in the given array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by not equal to the given value.' }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String(), {
                              description:
                                'Filter by values not matching the conditions in this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description: 'Filter by values greater than the given value.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to the given value.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description: 'Filter by values less than the given value.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description: 'Filter by values less than or equal to the given value.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Filter to apply on array properties to find overlapping values.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Filter to apply on array properties to find contained values.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Filter to apply on array properties to find contained values.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { description: "The variant's updated at." },
                    ),
                  ),
                  deleted_at: Type.Optional(
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $eq: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by exact value.' }),
                            Type.Array(Type.String(), { description: 'Filter by exact value.' }),
                          ]),
                        ),
                        $ne: Type.Optional(
                          Type.String({ description: 'Filter by not equal to the given value.' }),
                        ),
                        $in: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Filter by values included in the given array.',
                          }),
                        ),
                        $nin: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Filter by values not included in the given array.',
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Filter by not equal to the given value.' }),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Array(Type.String(), {
                              description:
                                'Filter by values not matching the conditions in this parameter.',
                            }),
                          ]),
                        ),
                        $gt: Type.Optional(
                          Type.String({
                            description: 'Filter by values greater than the given value.',
                          }),
                        ),
                        $gte: Type.Optional(
                          Type.String({
                            description:
                              'Filter by values greater than or equal to the given value.',
                          }),
                        ),
                        $lt: Type.Optional(
                          Type.String({
                            description: 'Filter by values less than the given value.',
                          }),
                        ),
                        $lte: Type.Optional(
                          Type.String({
                            description: 'Filter by values less than or equal to the given value.',
                          }),
                        ),
                        $like: Type.Optional(
                          Type.String({
                            description: 'Apply a `like` filter. Useful for strings only.',
                          }),
                        ),
                        $re: Type.Optional(
                          Type.String({
                            description: 'Apply a regex filter. Useful for strings only.',
                          }),
                        ),
                        $ilike: Type.Optional(
                          Type.String({
                            description:
                              'Apply a case-insensitive `like` filter. Useful for strings only.',
                          }),
                        ),
                        $fulltext: Type.Optional(
                          Type.String({ description: 'Filter to apply on full-text properties.' }),
                        ),
                        $overlap: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Filter to apply on array properties to find overlapping values.',
                          }),
                        ),
                        $contains: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Filter to apply on array properties to find contained values.',
                          }),
                        ),
                        $contained: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Filter to apply on array properties to find contained values.',
                          }),
                        ),
                        $exists: Type.Optional(
                          Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        ),
                      },
                      { description: "The variant's deleted at." },
                    ),
                  ),
                  limit: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  offset: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  order: Type.Optional(
                    Type.String({
                      description:
                        'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
                      externalDocs: { url: '#pagination' },
                    }),
                  ),
                  with_deleted: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  fields: Type.Optional(
                    Type.String({
                      description:
                        'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
                      externalDocs: { url: '#select-fields-and-relations' },
                    }),
                  ),
                  $and: Type.Optional(
                    Type.Array(Type.Object({}), {
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: Type.Optional(
                    Type.Array(Type.Object({}), {
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                },
                { description: "The product's variants." },
              ),
              Type.Object(
                {
                  sku: Type.Optional(
                    Type.Union([
                      Type.String({ description: "Filter by the variant's sku." }),
                      Type.Array(Type.String({ description: "A variant's sku." }), {
                        description: "Filter by the variant's skus.",
                      }),
                    ]),
                  ),
                  ean: Type.Optional(
                    Type.Union([
                      Type.String({ description: "Filter by the variant's ean." }),
                      Type.Array(Type.String({ description: "A variant's ean." }), {
                        description: "Filter by the variant's eans.",
                      }),
                    ]),
                  ),
                  upc: Type.Optional(
                    Type.Union([
                      Type.String({ description: "Filter by the variant's upc." }),
                      Type.Array(Type.String({ description: "A variant's upc." }), {
                        description: "Filter by the variant's upcs.",
                      }),
                    ]),
                  ),
                  barcode: Type.Optional(
                    Type.Union([
                      Type.String({ description: "Filter by the variant's barcode." }),
                      Type.Array(Type.String({ description: "A variant's barcode." }), {
                        description: "Filter by the variant's barcodes.",
                      }),
                    ]),
                  ),
                },
                { description: 'Filter the products by their variants.' },
              ),
            ]),
          ),
          country_code: Type.Optional(Type.String({ description: "The product's country code." })),
          cart_id: Type.Optional(Type.String({ description: "The product's cart id." })),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a product's external ID." }),
              Type.Array(Type.String({ description: 'The external ID.' }), {
                description: 'Filter by external IDs.',
              }),
            ]),
          ),
          option_value_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Filter by a product option value ID to retrieve products that have variants with that option value.',
              }),
              Type.Array(Type.String({ description: 'The product option value ID.' }), {
                description:
                  'Filter by product option value IDs to retrieve products that have variants with those option values.',
              }),
            ]),
          ),
          option_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Filter by a product option ID to retrieve products that have variants with that option.',
              }),
              Type.Array(Type.String({ description: 'The product option ID.' }), {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreProductResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          region_id: Type.Optional(
            Type.String({
              description:
                "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          country_code: Type.Optional(
            Type.String({
              description:
                "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
            }),
          ),
          province: Type.Optional(
            Type.String({
              description:
                'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          cart_id: Type.Optional(
            Type.String({
              description:
                "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        limit: Type.Number({
                          description: 'The maximum number of items returned.',
                        }),
                        offset: Type.Number({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                        count: Type.Number({ description: 'The total number of items.' }),
                      },
                      { description: 'The paginated list of regions.' },
                    ),
                    Type.Object(
                      {
                        regions: Type.Array(StoreRegionSchema, {
                          description: 'The list of regions.',
                        }),
                      },
                      { description: 'The paginated list of regions.' },
                    ),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          q: Type.Optional(
            Type.String({
              description: "Search term to filter the region's searchable properties.",
            }),
          ),
          id: Type.Optional(
            Type.Union([
              Type.String({ description: "Filter by a region's ID." }),
              Type.Array(Type.String({ description: "A region's ID." }), {
                description: 'Filter by region IDs.',
              }),
            ]),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'Filter by a region name.' }),
              Type.Array(Type.String({ description: "A region's name." }), {
                description: 'Filter by region names.',
              }),
            ]),
          ),
          currency_code: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Filter by a currency code to retrieve regions that use that code.',
              }),
              Type.Array(Type.String({ description: 'A currency code.' }), {
                description:
                  'Filter by currency codes to retrieve regions that use one of these codes.',
              }),
            ]),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
                toStandardSchemaV1(
                  Type.Object(
                    { region: StoreRegionSchema },
                    { description: "The region's details." },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        limit: Type.Number({
                          description: 'The maximum number of items returned.',
                        }),
                        offset: Type.Number({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                        count: Type.Number({ description: 'The total number of items.' }),
                      },
                      { description: 'The paginated list of return reasons.' },
                    ),
                    Type.Object(
                      {
                        return_reasons: Type.Array(StoreReturnReasonSchema, {
                          description: 'The list of return reasons.',
                        }),
                      },
                      { description: 'The paginated list of return reasons.' },
                    ),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreReturnReasonResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
            'application/json': { schema: resolver(toStandardSchemaV1(StoreReturnResponseSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreCreateReturnSchema)),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      results: Type.Array(
                        Type.Object(
                          {
                            hits: Type.Array(
                              Type.Object(
                                {
                                  id: Type.String({
                                    description:
                                      "The value of the index's primary key for this document. `query.search` uses\nit to hydrate the rest of the entity through `query.graph`.",
                                  }),
                                  score: Type.Optional(
                                    Type.Number({
                                      description:
                                        "The hit's relevance score. It's only returned when the query enables `include_score`.",
                                    }),
                                  ),
                                  document: Type.Object(
                                    {},
                                    {
                                      description:
                                        'The retrievable fields the search engine returned for this document.',
                                    },
                                  ),
                                  highlights: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          "The highlighted fragments of the matched fields, keyed by each field's dotted path. They're only returned when the query enables `highlight`.",
                                      },
                                    ),
                                  ),
                                },
                                { description: 'A document matching the query.' },
                              ),
                              {
                                description:
                                  "The documents matching the query, ordered by the query's sort or by relevance.",
                              },
                            ),
                            facets: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'The computed facets, keyed by the field they were requested on.',
                                },
                              ),
                            ),
                            metadata: SearchResultMetadataSchema,
                            provider_metadata: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Extra details the search provider returned, passed through as-is.',
                                },
                              ),
                            ),
                          },
                          { description: 'The results of one of the posted queries.' },
                        ),
                        {
                          description:
                            'The results of the posted queries, in the order they were sent in.',
                        },
                      ),
                    },
                    { description: 'The results of the search queries.' },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store/publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              queries: Type.Array(
                Type.Intersect([
                  Type.Object(
                    {
                      entity: Type.String({
                        description:
                          'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                      }),
                      fields: Type.Optional(
                        Type.Array(Type.String({ description: "A field's dotted path." }), {
                          description:
                            'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                        }),
                      ),
                      filters: Type.Optional(
                        Type.Intersect([
                          Type.Object(
                            {
                              $and: Type.Optional(
                                Type.Array(Type.Object({}), {
                                  description:
                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                }),
                              ),
                              $or: Type.Optional(
                                Type.Array(Type.Object({}), {
                                  description:
                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                }),
                              ),
                              $not: Type.Optional(
                                Type.Intersect([
                                  Type.Object(
                                    {
                                      $and: Type.Optional(
                                        Type.Array(Type.Object({}), {
                                          description:
                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                        }),
                                      ),
                                      $or: Type.Optional(
                                        Type.Array(Type.Object({}), {
                                          description:
                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                        }),
                                      ),
                                      $not: Type.Optional(
                                        Type.Intersect([
                                          Type.Object(
                                            {
                                              $and: Type.Optional(
                                                Type.Array(Type.Object({}), {
                                                  description:
                                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                }),
                                              ),
                                              $or: Type.Optional(
                                                Type.Array(Type.Object({}), {
                                                  description:
                                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                }),
                                              ),
                                              $not: Type.Optional(
                                                Type.Intersect([
                                                  Type.Object(
                                                    {
                                                      $and: Type.Optional(
                                                        Type.Array(Type.Object({}), {
                                                          description:
                                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                        }),
                                                      ),
                                                      $or: Type.Optional(
                                                        Type.Array(Type.Object({}), {
                                                          description:
                                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                        }),
                                                      ),
                                                      $not: Type.Optional(
                                                        Type.Intersect([
                                                          Type.Object(
                                                            {},
                                                            {
                                                              description:
                                                                'Filter by values not matching the conditions in this parameter.',
                                                            },
                                                          ),
                                                          Type.Object(
                                                            {},
                                                            {
                                                              description:
                                                                'Filter by values not matching the conditions in this parameter.',
                                                            },
                                                          ),
                                                        ]),
                                                      ),
                                                      q: Type.Optional(
                                                        Type.String({
                                                          description:
                                                            'The free-text query to match the documents against.',
                                                        }),
                                                      ),
                                                    },
                                                    {
                                                      description:
                                                        'Filter by values not matching the conditions in this parameter.',
                                                    },
                                                  ),
                                                  Type.Object(
                                                    {},
                                                    {
                                                      description:
                                                        'Filter by values not matching the conditions in this parameter.',
                                                    },
                                                  ),
                                                ]),
                                              ),
                                              q: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The free-text query to match the documents against.',
                                                }),
                                              ),
                                            },
                                            {
                                              description:
                                                'Filter by values not matching the conditions in this parameter.',
                                            },
                                          ),
                                          Type.Object(
                                            {},
                                            {
                                              description:
                                                'Filter by values not matching the conditions in this parameter.',
                                            },
                                          ),
                                        ]),
                                      ),
                                      q: Type.Optional(
                                        Type.String({
                                          description:
                                            'The free-text query to match the documents against.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    },
                                  ),
                                  Type.Object(
                                    {},
                                    {
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    },
                                  ),
                                ]),
                              ),
                              q: Type.Optional(
                                Type.String({
                                  description:
                                    'The free-text query to match the documents against.',
                                }),
                              ),
                            },
                            {
                              description:
                                'The filters to apply, including the free-text query as `q`.',
                            },
                          ),
                          Type.Object(
                            {},
                            {
                              description:
                                'The filters to apply, including the free-text query as `q`.',
                            },
                          ),
                        ]),
                      ),
                      pagination: Type.Optional(SearchPaginationSchema),
                    },
                    {
                      description:
                        "A single query to run against one of the store's search indexes.",
                    },
                  ),
                  Type.Object(
                    { search_options: Type.Optional(SearchOptionsSchema) },
                    {
                      description:
                        'The options changing how the query is matched, scored, and aggregated.',
                    },
                  ),
                ]),
                { description: 'The queries to run, in the order their results are returned in.' },
              ),
            },
            { description: 'A batch of queries to run in one round-trip to the search engine.' },
          ),
          Type.Intersect([
            Type.Object(
              {
                entity: Type.String({
                  description:
                    'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                }),
                fields: Type.Optional(
                  Type.Array(Type.String({ description: "A field's dotted path." }), {
                    description:
                      'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                  }),
                ),
                filters: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        $and: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $not: Type.Optional(
                          Type.Intersect([
                            Type.Object(
                              {
                                $and: Type.Optional(
                                  Type.Array(Type.Object({}), {
                                    description:
                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $or: Type.Optional(
                                  Type.Array(Type.Object({}), {
                                    description:
                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $not: Type.Optional(
                                  Type.Intersect([
                                    Type.Object(
                                      {
                                        $and: Type.Optional(
                                          Type.Array(Type.Object({}), {
                                            description:
                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                          }),
                                        ),
                                        $or: Type.Optional(
                                          Type.Array(Type.Object({}), {
                                            description:
                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                          }),
                                        ),
                                        $not: Type.Optional(
                                          Type.Intersect([
                                            Type.Object(
                                              {
                                                $and: Type.Optional(
                                                  Type.Array(Type.Object({}), {
                                                    description:
                                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                  }),
                                                ),
                                                $or: Type.Optional(
                                                  Type.Array(Type.Object({}), {
                                                    description:
                                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                  }),
                                                ),
                                                $not: Type.Optional(
                                                  Type.Intersect([
                                                    Type.Object(
                                                      {
                                                        $and: Type.Optional(
                                                          Type.Array(Type.Object({}), {
                                                            description:
                                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                          }),
                                                        ),
                                                        $or: Type.Optional(
                                                          Type.Array(Type.Object({}), {
                                                            description:
                                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                          }),
                                                        ),
                                                        $not: Type.Optional(
                                                          Type.Intersect([
                                                            Type.Object(
                                                              {},
                                                              {
                                                                description:
                                                                  'Filter by values not matching the conditions in this parameter.',
                                                              },
                                                            ),
                                                            Type.Object(
                                                              {},
                                                              {
                                                                description:
                                                                  'Filter by values not matching the conditions in this parameter.',
                                                              },
                                                            ),
                                                          ]),
                                                        ),
                                                        q: Type.Optional(
                                                          Type.String({
                                                            description:
                                                              'The free-text query to match the documents against.',
                                                          }),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'Filter by values not matching the conditions in this parameter.',
                                                      },
                                                    ),
                                                    Type.Object(
                                                      {},
                                                      {
                                                        description:
                                                          'Filter by values not matching the conditions in this parameter.',
                                                      },
                                                    ),
                                                  ]),
                                                ),
                                                q: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The free-text query to match the documents against.',
                                                  }),
                                                ),
                                              },
                                              {
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              },
                                            ),
                                            Type.Object(
                                              {},
                                              {
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              },
                                            ),
                                          ]),
                                        ),
                                        q: Type.Optional(
                                          Type.String({
                                            description:
                                              'The free-text query to match the documents against.',
                                          }),
                                        ),
                                      },
                                      {
                                        description:
                                          'Filter by values not matching the conditions in this parameter.',
                                      },
                                    ),
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'Filter by values not matching the conditions in this parameter.',
                                      },
                                    ),
                                  ]),
                                ),
                                q: Type.Optional(
                                  Type.String({
                                    description:
                                      'The free-text query to match the documents against.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                            Type.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                          ]),
                        ),
                        q: Type.Optional(
                          Type.String({
                            description: 'The free-text query to match the documents against.',
                          }),
                        ),
                      },
                      {
                        description: 'The filters to apply, including the free-text query as `q`.',
                      },
                    ),
                    Type.Object(
                      {},
                      {
                        description: 'The filters to apply, including the free-text query as `q`.',
                      },
                    ),
                  ]),
                ),
                pagination: Type.Optional(SearchPaginationSchema),
              },
              { description: "A single query to run against one of the store's search indexes." },
            ),
            Type.Object(
              { search_options: Type.Optional(SearchOptionsSchema) },
              {
                description:
                  'The options changing how the query is matched, scored, and aggregated.',
              },
            ),
          ]),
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
              schema: resolver(toStandardSchemaV1(StoreShippingOptionListResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            }),
          ),
          cart_id: Type.String({
            description: 'The ID of the cart to retrieve its shipping options.',
          }),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          is_return: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreShippingOptionResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object(
          {
            cart_id: Type.String({
              description: 'The ID of the cart the shipping option is used in.',
            }),
            data: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    "Custom data that's useful for the fulfillment provider to calculate the price.",
                  externalDocs: {
                    url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
                  },
                },
              ),
            ),
          },
          { description: "The calculation's details." },
        ),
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
              schema: resolver(toStandardSchemaV1(StoreStoreCreditAccountsResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          currency_code: Type.Optional(
            Type.String({
              description: "Filter by the store credit account's currency code.",
              examples: ['usd'],
            }),
          ),
          created_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
                      description: 'Filter by an exact match.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                    Type.Object(
                      {},
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(
                      Type.String({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    },
                  ),
                ),
                $contains: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    },
                  ),
                ),
                $contained: Type.Optional(
                  Type.Array(
                    Type.String({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                    { description: 'Filter arrays that contain all values of this parameter.' },
                  ),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by a store credit account's creation date." },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                $and: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $or: Type.Optional(
                  Type.Array(Type.Object({}), {
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  }),
                ),
                $eq: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Filter by an exact match.' }),
                    Type.Array(Type.String({ description: 'Filter by an exact match.' }), {
                      description: 'Filter by an exact match.',
                    }),
                  ]),
                ),
                $ne: Type.Optional(
                  Type.String({ description: 'Filter by values not equal to this parameter.' }),
                ),
                $in: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values in this array.' }), {
                    description: 'Filter by values in this array.',
                  }),
                ),
                $nin: Type.Optional(
                  Type.Array(Type.String({ description: 'Filter by values not in this array.' }), {
                    description: 'Filter by values not in this array.',
                  }),
                ),
                $not: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Filter by values not matching the conditions in this parameter.',
                    }),
                    Type.Object(
                      {},
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                    Type.Array(
                      Type.String({
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                      {
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      },
                    ),
                  ]),
                ),
                $gt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $gte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lt: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $lte: Type.Optional(
                  Type.String({
                    description:
                      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  }),
                ),
                $like: Type.Optional(
                  Type.String({ description: 'Apply a `like` filter. Useful for strings only.' }),
                ),
                $re: Type.Optional(
                  Type.String({ description: 'Apply a regex filter. Useful for strings only.' }),
                ),
                $ilike: Type.Optional(
                  Type.String({
                    description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
                  }),
                ),
                $fulltext: Type.Optional(
                  Type.String({ description: 'Filter to apply on full-text properties.' }),
                ),
                $overlap: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    },
                  ),
                ),
                $contains: Type.Optional(
                  Type.Array(
                    Type.String({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                    {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    },
                  ),
                ),
                $contained: Type.Optional(
                  Type.Array(
                    Type.String({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                    { description: 'Filter arrays that contain all values of this parameter.' },
                  ),
                ),
                $exists: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
              },
              { description: "Filter by a store credit account's update date." },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.String({
              description:
                'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              externalDocs: { url: '#pagination' },
            }),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              externalDocs: { url: '#select-fields-and-relations' },
            }),
          ),
          $and: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: Type.Optional(
            Type.Array(Type.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          with_deleted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
              schema: resolver(toStandardSchemaV1(StoreClaimStoreCreditAccountResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StoreClaimStoreCreditAccountParamsSchema)),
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
              schema: resolver(toStandardSchemaV1(StoreStoreCreditAccountResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
      toStandardSchemaV1(
        Type.Object({
          'x-publishable-api-key': Type.String({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
          'x-medusa-locale': Type.Optional(
            Type.String({
              examples: ['en-US'],
              externalDocs: {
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
