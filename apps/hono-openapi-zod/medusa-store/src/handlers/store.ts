import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .intersection(
          StoreCreateCartSchema,
          z
            .object({
              additional_data: z
                .object({})
                .meta({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                })
                .exactOptional(),
            })
            .meta({ description: "The cart's details." }),
        )
        .meta({ description: "The cart's details." }),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
                z
                  .object({ cart: StoreCartSchema })
                  .meta({ description: "The updated cart's details." }),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .intersection(
          UpdateCartDataSchema,
          z
            .object({
              additional_data: z
                .object({})
                .meta({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties to update in the cart item.' }),
        )
        .meta({ description: 'The properties to update in the cart item.' }),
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
                z.xor([
                  z
                    .object({
                      type: z
                        .string()
                        .default('order')
                        .meta({
                          description:
                            'The type of the returned object. In this case, the order is returned because the cart was completed successfully.',
                        }),
                      order: StoreOrderSchema,
                    })
                    .meta({ description: "The created order's details." }),
                  z
                    .object({
                      type: z
                        .string()
                        .default('cart')
                        .meta({
                          description:
                            'The type of the returned object. In this case, the cart is returned because an error has occurred.',
                        }),
                      cart: StoreCartSchema,
                      error: z
                        .object({
                          message: z.string().meta({ description: "The error's message." }),
                          name: z.string().meta({ description: "The error's name." }),
                          type: z
                            .string()
                            .meta({
                              description:
                                "The error's type. Can be a [MedusaError type](https://docs.medusajs.com/learn/fundamentals/api-routes/errors#medusaerror-types) or `payment_authorization_error` or `payment_requires_more_error` for payment-related errors.\n",
                            }),
                        })
                        .meta({ description: "The error's details." }),
                    })
                    .meta({ description: 'The details of why the cart completion failed.' }),
                ]),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          additional_data: z
            .object({})
            .meta({
              description:
                'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Optional additional data to pass to the underlying workflow.' }),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreAddGiftCardToCartSchema),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreRemoveGiftCardFromCartSchema),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .intersection(
          z
            .object({
              variant_id: z
                .string()
                .meta({ description: 'The ID of the product variant to add as a line item.' }),
              quantity: z.number().meta({ description: "The item's quantity." }),
              metadata: z
                .object({})
                .meta({ description: "The item's metadata, can hold custom key-value pairs." })
                .exactOptional(),
            })
            .meta({ description: 'The details of the line item to add.' }),
          z
            .object({
              additional_data: z
                .object({})
                .meta({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The details of the line item to add.' }),
        )
        .meta({ description: 'The details of the line item to add.' }),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string(), line_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .intersection(
          z
            .object({
              quantity: z.number().meta({ description: "The item's quantity." }),
              metadata: z
                .object({})
                .meta({ description: "The item's metadata, can hold custom key-value pairs." })
                .exactOptional(),
            })
            .meta({ description: 'The details to update in the line item.' }),
          z
            .object({
              additional_data: z
                .object({})
                .meta({
                  description:
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The details to update in the line item.' }),
        )
        .meta({ description: 'The details to update in the line item.' }),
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
                z
                  .intersection(
                    z
                      .object({
                        id: z.string().meta({ description: 'The ID of the deleted line item.' }),
                        object: z
                          .string()
                          .default('line-item')
                          .meta({ description: 'The name of the deleted object.' }),
                        deleted: z.boolean().meta({ description: 'Whether the item was deleted.' }),
                      })
                      .meta({ description: "The deletion's details." }),
                    z
                      .object({
                        parent: StoreCartSchema.meta({
                          description: 'The cart that the item belonged to.',
                        }).exactOptional(),
                      })
                      .meta({ description: "The deletion's details." }),
                  )
                  .meta({ description: "The deletion's details." }),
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
    validator('param', z.object({ id: z.string(), line_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreCartAddPromotionSchema),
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
                z.object({ cart: StoreCartSchema }).meta({ description: "The cart's details." }),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreCartRemovePromotionSchema),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .xor([
          z.intersection(
            StoreAddCartShippingMethodsBaseSchema,
            z
              .object({
                additional_data: z
                  .object({})
                  .meta({
                    description:
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  })
                  .exactOptional(),
              })
              .meta({ description: "The shipping method's details." }),
          ),
          z.intersection(
            z
              .array(StoreAddCartShippingMethodsBaseSchema)
              .meta({ description: 'An array of shipping methods to add to the cart.' }),
            z
              .object({
                additional_data: z
                  .object({})
                  .meta({
                    description:
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  })
                  .exactOptional(),
              })
              .meta({ description: "The shipping method's details." }),
          ),
        ])
        .meta({ description: "The shipping method's details." }),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreAddStoreCreditsToCartSchema),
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
          content: { 'application/json': { schema: resolver(StoreCartResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
                z.intersection(
                  z
                    .object({
                      limit: z
                        .number()
                        .meta({ description: 'The maximum number of items returned.' }),
                      offset: z
                        .number()
                        .meta({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                      count: z.number().meta({ description: 'The total number of items.' }),
                    })
                    .meta({ description: 'The paginated list of collections.' }),
                  z
                    .object({
                      collections: z
                        .array(StoreCollectionSchema)
                        .meta({ description: "The collection's collections." }),
                    })
                    .meta({ description: 'The paginated list of collections.' }),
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          })
          .exactOptional(),
        title: z
          .union([
            z.string().meta({ description: "Filter by a collection's title." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A title.' })),
              )
              .meta({ description: 'Filter by collection titles.' }),
          ])
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the collection's creation date." })
          .exactOptional(),
        updated_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the collection's update date." })
          .exactOptional(),
        handle: z
          .union([
            z.string().meta({ description: "Filter by a collection's handle." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A handle.' })),
              )
              .meta({ description: 'Filter by collection handles.' }),
          ])
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Search term to filter the collection's searchable properties." })
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        id: z
          .union([
            z.string().meta({ description: "Filter by a collection's ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "The collection's ID." })),
              )
              .meta({ description: 'Filter by collection IDs.' }),
          ])
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        external_id: z
          .union([
            z.string().meta({ description: "Filter by a collection's external id." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A collection's external id." })),
              )
              .meta({ description: 'Filter by collection external ids.' }),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreCollectionResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreCurrencyListResponseSchema) } },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          })
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Search term to filter the currency's searchable properties." })
          .exactOptional(),
        code: z
          .union([
            z.string().meta({ description: 'Filter by a currency code.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A currency code.' })),
              )
              .meta({ description: 'Filter by currency codes.' }),
          ])
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreCurrencyResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ code: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreCustomerResponseSchema) } },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreCreateCustomerSchema),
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
          content: { 'application/json': { schema: resolver(StoreCustomerResponseSchema) } },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreCustomerResponseSchema) } },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreUpdateCustomerSchema),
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
            'application/json': { schema: resolver(StoreCustomerAddressListResponseSchema) },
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
      z.object({
        city: z
          .union([
            z.string().meta({ description: 'Filter by a city.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A city.' })),
              )
              .meta({ description: 'Filter by cities.' }),
          ])
          .exactOptional(),
        postal_code: z
          .union([
            z.string().meta({ description: 'Filter by a postal code.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A postal code.' })),
              )
              .meta({ description: 'Filter by postal codes.' }),
          ])
          .exactOptional(),
        country_code: z
          .union([
            z.string().meta({ description: 'Filter by a country code.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A country code.' })),
              )
              .meta({ description: 'Filter by country codes.' }),
          ])
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Search term to filter the address's searchable properties." })
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: "The customer's with deleted." })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreCustomerResponseSchema) } },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreCreateCustomerAddressSchema),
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
          content: { 'application/json': { schema: resolver(StoreCustomerAddressResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ address_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreCustomerResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ address_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreUpdateCustomerAddressSchema),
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
                z
                  .intersection(
                    z
                      .object({
                        id: z.string().meta({ description: "The address's ID." }),
                        object: z
                          .string()
                          .default('address')
                          .meta({ description: 'The name of the deleted object.' }),
                        deleted: z
                          .boolean()
                          .meta({ description: 'Whether the address was deleted.' }),
                      })
                      .meta({ description: "The deletion's details." }),
                    z
                      .object({
                        parent: StoreCustomerSchema.meta({
                          description: 'The details of the customer the address belongs to.',
                        }).exactOptional(),
                      })
                      .meta({ description: "The deletion's details." }),
                  )
                  .meta({ description: "The deletion's details." }),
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
    validator('param', z.object({ address_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ idOrCode: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreLocaleListResponseSchema) } },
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
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
                z.intersection(
                  z
                    .object({
                      limit: z
                        .number()
                        .meta({ description: 'The maximum number of items returned.' }),
                      offset: z
                        .number()
                        .meta({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                      count: z.number().meta({ description: 'The total number of items.' }),
                    })
                    .meta({ description: 'The paginated list of orders.' }),
                  z
                    .object({
                      orders: z
                        .array(StoreOrderSchema)
                        .meta({ description: "The order's orders." }),
                    })
                    .meta({ description: 'The paginated list of orders.' }),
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          })
          .exactOptional(),
        id: z
          .union([
            z.string().meta({ description: 'Filter by an order ID.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'An order ID.' })),
              )
              .meta({ description: 'Filter by order IDs.' }),
          ])
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({ description: "The order's $and." })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({ description: "The order's $or." })
          .exactOptional(),
        status: z
          .union([
            z
              .enum(['canceled', 'requires_action', 'pending', 'completed', 'draft', 'archived'])
              .meta({ description: "The order's status." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .enum([
                      'canceled',
                      'requires_action',
                      'pending',
                      'completed',
                      'draft',
                      'archived',
                    ])
                    .meta({ description: "The status's details." }),
                ),
              )
              .meta({ description: "The order's status." }),
          ])
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreOrderResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreOrderResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreAcceptOrderTransferSchema),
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
          content: { 'application/json': { schema: resolver(StoreOrderResponseSchema) } },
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreOrderResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreDeclineOrderTransferSchema),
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
          content: { 'application/json': { schema: resolver(StoreOrderResponseSchema) } },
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreRequestOrderTransferSchema),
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
            'application/json': { schema: resolver(StorePaymentCollectionResponseSchema) },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreCreatePaymentCollectionSchema),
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
            'application/json': { schema: resolver(StorePaymentCollectionResponseSchema) },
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreInitializePaymentSessionSchema),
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
            'application/json': { schema: resolver(StorePaymentCollectionResponseSchema) },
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
    validator('param', z.object({ id: z.string(), session_id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store/publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreUpdatePaymentSessionSchema),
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
                z.intersection(
                  z
                    .object({
                      limit: z
                        .number()
                        .meta({ description: 'The maximum number of items returned.' }),
                      offset: z
                        .number()
                        .meta({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                      count: z.number().meta({ description: 'The total number of items.' }),
                    })
                    .meta({ description: 'The list of payment providers.' }),
                  z
                    .object({
                      payment_providers: z
                        .array(StorePaymentProviderSchema)
                        .meta({ description: 'The list of payment providers.' }),
                    })
                    .meta({ description: 'The list of payment providers.' }),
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          })
          .exactOptional(),
        region_id: z.string().meta({ description: 'Filter by a region ID.' }),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(StoreProductCategoryListResponseSchema) },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          })
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Search term to filter the product category's properties." })
          .exactOptional(),
        id: z
          .union([
            z.string().meta({ description: "Filter by a product category's ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A product category ID.' })),
              )
              .meta({ description: 'Filter by product category IDs.' }),
          ])
          .exactOptional(),
        description: z
          .union([
            z
              .string()
              .meta({
                description:
                  'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
              }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A description.' })),
              )
              .meta({
                description:
                  'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              }),
          ])
          .exactOptional(),
        handle: z
          .union([
            z.string().meta({ description: "Filter by a category's handle." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A handle.' })),
              )
              .meta({ description: 'Filter by category handles.' }),
          ])
          .exactOptional(),
        parent_category_id: z
          .union([
            z
              .string()
              .meta({ description: 'The ID of a category to retrieve its child categories.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A product category's ID." })),
              )
              .meta({ description: 'The ID of categories to retrieve their child categories.' }),
          ])
          .exactOptional(),
        include_ancestors_tree: z
          .stringbool()
          .meta({
            description:
              "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          })
          .exactOptional(),
        include_descendants_tree: z
          .stringbool()
          .meta({
            description:
              'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
          })
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the category's creation date." })
          .exactOptional(),
        updated_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the category's update date." })
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({ description: "The product category's $or." })
          .exactOptional(),
        name: z
          .union([
            z.string().meta({ description: 'Filter by a product category name.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A product category name.' })),
              )
              .meta({ description: 'Filter by product category names.' }),
          ])
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        external_id: z
          .union([
            z.string().meta({ description: "Filter by a product category's external id." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A product category's external id." })),
              )
              .meta({ description: 'Filter by product category external ids.' }),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreProductCategoryResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        include_ancestors_tree: z
          .stringbool()
          .meta({
            description:
              "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          })
          .exactOptional(),
        include_descendants_tree: z
          .stringbool()
          .meta({
            description:
              'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
                z.intersection(
                  z
                    .object({
                      limit: z
                        .number()
                        .meta({ description: 'The maximum number of items returned.' }),
                      offset: z
                        .number()
                        .meta({
                          description: 'The number of items skipped before the returned items.',
                        }),
                      count: z.number().meta({ description: 'The total number of items.' }),
                      estimate_count: z
                        .number()
                        .meta({
                          description:
                            'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'This list of product options.' }),
                  z
                    .object({
                      product_options: z
                        .array(StoreProductOptionSchema)
                        .meta({ description: 'The list of product options.' }),
                    })
                    .meta({ description: 'This list of product options.' }),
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
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "A search term to filter the product option's searchable fields." })
          .exactOptional(),
        title: z
          .union([
            z.string().meta({ description: "Filter by the product option's title." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A product option title.' })),
              )
              .meta({ description: 'Filter by multiple product option titles.' }),
          ])
          .exactOptional(),
        is_exclusive: z
          .stringbool()
          .meta({
            description:
              'Filter by whether the product option is exclusive to a product or global.',
          })
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                  )
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values in this array.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .string()
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                    ),
                  )
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                ),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by a product option's creation date." })
          .exactOptional(),
        updated_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                  )
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values in this array.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .string()
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                    ),
                  )
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                ),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by a product option's update date." })
          .exactOptional(),
        deleted_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                  )
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values in this array.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .string()
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                    ),
                  )
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                ),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by a product option's deletion date." })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: "The product option's with deleted." })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        id: z
          .union([
            z.string().meta({ description: "Filter by a product option's ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "The product option's ID." })),
              )
              .meta({ description: 'Filter by product option IDs.' }),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreProductOptionResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreProductTagListResponseSchema) } },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Query to search product tag's searchable fields." })
          .exactOptional(),
        id: z
          .union([
            z.string().meta({ description: "Filter by a product tag's ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A product tag's ID." })),
              )
              .meta({ description: 'Filter by product tag IDs.' }),
          ])
          .exactOptional(),
        value: z
          .union([
            z.string().meta({ description: "Filter by a product tag's value." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A product tag's value." })),
              )
              .meta({ description: 'Filter by product tag values.' }),
          ])
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the tag's creation date." })
          .exactOptional(),
        updated_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the tag's update date." })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        external_id: z
          .union([
            z.string().meta({ description: "Filter by a product tag's external ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A product tag's external ID." })),
              )
              .meta({ description: 'Filter by product tag external IDs.' }),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreProductTagResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreProductTypeListResponseSchema) } },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Query to search the product type's searchable fields." })
          .exactOptional(),
        id: z
          .union([
            z.string().meta({ description: "Filter by a product type's ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A product type's ID." })),
              )
              .meta({ description: 'Filter by product type IDs.' }),
          ])
          .exactOptional(),
        value: z
          .union([
            z.string().meta({ description: "Filter by a product type's value." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A product type's value." })),
              )
              .meta({ description: 'Filter by product type values.' }),
          ])
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the type's creation date." })
          .exactOptional(),
        updated_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the type's update date." })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        external_id: z
          .union([
            z.string().meta({ description: "Filter by a product type's external ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A product type's external ID." })),
              )
              .meta({ description: 'Filter by product type external IDs.' }),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreProductTypeResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
                z.intersection(
                  z
                    .object({
                      limit: z
                        .number()
                        .meta({ description: 'The maximum number of items returned in the list.' }),
                      offset: z
                        .number()
                        .meta({
                          description: 'The number of items skipped before the retrieved list.',
                        }),
                      count: z
                        .number()
                        .meta({ description: 'The total number of items available.' }),
                      estimate_count: z
                        .number()
                        .meta({
                          description:
                            'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The pagination details.' }),
                  z
                    .object({
                      variants: z
                        .array(StoreProductVariantSchema)
                        .meta({ description: 'The list of product variants.' }),
                    })
                    .meta({ description: 'The list of product variants.' }),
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
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        sku: z
          .union([
            z.string().meta({ description: "Filter by a product variant's sku." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "The product variant's sku." })),
              )
              .meta({ description: 'Filter by product variant skus.' }),
          ])
          .exactOptional(),
        manage_inventory: z
          .stringbool()
          .meta({
            description: 'Filter by whether Medusa manages inventory for the product variant.',
          })
          .exactOptional(),
        allow_backorder: z
          .stringbool()
          .meta({
            description: 'Filter by whether backorders are allowed for the product variant.',
          })
          .exactOptional(),
        product_id: z
          .union([
            z.string().meta({ description: 'Filter by a product ID to retrieve its variants.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "The product's ID." })),
              )
              .meta({ description: 'Filter by product IDs to retrieve their variants.' }),
          ])
          .exactOptional(),
        q: z
          .string()
          .meta({ description: 'Query to search variants by their searchable fields.' })
          .exactOptional(),
        id: z
          .union([
            z.string().meta({ description: "Filter by a product variant's ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "The product variant's ID." })),
              )
              .meta({ description: 'Filter by product variant IDs.' }),
          ])
          .exactOptional(),
        options: z
          .object({
            value: z.string().meta({ description: "The option's value." }).exactOptional(),
            option_id: z.string().meta({ description: "The option's ID." }).exactOptional(),
          })
          .meta({ description: "Apply filters on the product variant's options." })
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by exact value.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .meta({ description: 'Filter by exact value.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by not equal to the given value.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({ description: 'Filter by values included in the given array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({ description: 'Filter by values not included in the given array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by not equal to the given value.' }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({ description: 'Filter by values greater than the given value.' })
              .exactOptional(),
            $gte: z
              .string()
              .meta({ description: 'Filter by values greater than or equal to the given value.' })
              .exactOptional(),
            $lt: z
              .string()
              .meta({ description: 'Filter by values less than the given value.' })
              .exactOptional(),
            $lte: z
              .string()
              .meta({ description: 'Filter by values less than or equal to the given value.' })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description: 'Filter to apply on array properties to find overlapping values.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({ description: 'Filter by whether a value exists or not.' })
              .exactOptional(),
          })
          .meta({ description: "Filter by the product variant's creation date." })
          .exactOptional(),
        updated_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by exact value.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .meta({ description: 'Filter by exact value.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by not equal to the given value.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({ description: 'Filter by values included in the given array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({ description: 'Filter by values not included in the given array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by not equal to the given value.' }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({ description: 'Filter by values greater than the given value.' })
              .exactOptional(),
            $gte: z
              .string()
              .meta({ description: 'Filter by values greater than or equal to the given value.' })
              .exactOptional(),
            $lt: z
              .string()
              .meta({ description: 'Filter by values less than the given value.' })
              .exactOptional(),
            $lte: z
              .string()
              .meta({ description: 'Filter by values less than or equal to the given value.' })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description: 'Filter to apply on array properties to find overlapping values.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({ description: 'Filter by whether a value exists or not.' })
              .exactOptional(),
          })
          .meta({ description: "Filter by the product variant's last update date." })
          .exactOptional(),
        deleted_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by exact value.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .meta({ description: 'Filter by exact value.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by not equal to the given value.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({ description: 'Filter by values included in the given array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({ description: 'Filter by values not included in the given array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by not equal to the given value.' }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({ description: 'Filter by values greater than the given value.' })
              .exactOptional(),
            $gte: z
              .string()
              .meta({ description: 'Filter by values greater than or equal to the given value.' })
              .exactOptional(),
            $lt: z
              .string()
              .meta({ description: 'Filter by values less than the given value.' })
              .exactOptional(),
            $lte: z
              .string()
              .meta({ description: 'Filter by values less than or equal to the given value.' })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description: 'Filter to apply on array properties to find overlapping values.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({
                description: 'Filter to apply on array properties to find contained values.',
              })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({ description: 'Filter by whether a value exists or not.' })
              .exactOptional(),
          })
          .meta({ description: "Filter by the product variant's deletion date." })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: "The product variant's with deleted." })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreProductListResponseSchema) } },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          })
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Search term to filter the product's searchable properties." })
          .exactOptional(),
        id: z
          .union([
            z.string().meta({ description: 'Filter by a product ID.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A product ID.' })),
              )
              .meta({ description: 'Filter by product IDs.' }),
          ])
          .exactOptional(),
        title: z
          .union([
            z.string().meta({ description: 'Filter by a title.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A title.' })),
              )
              .meta({ description: 'Filter by titles.' }),
          ])
          .exactOptional(),
        handle: z
          .union([
            z.string().meta({ description: 'Filter by a product handle.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A product handle.' })),
              )
              .meta({ description: 'Filter by product handles.' }),
          ])
          .exactOptional(),
        is_giftcard: z
          .stringbool()
          .meta({ description: 'Whether the product is a gift card.' })
          .exactOptional(),
        collection_id: z
          .any()
          .meta({
            description: "Filter by a collection's ID to retrieve the products in it.",
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
              description: "Storefront guide: Retrieve a collection's products.",
            },
          })
          .exactOptional(),
        tag_id: z
          .union([
            z.string().meta({ description: "Filter by a product tag's ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A product tag ID.' })),
              )
              .meta({ description: 'Filter by product tag IDs.' }),
          ])
          .exactOptional(),
        type_id: z
          .union([
            z.string().meta({ description: "Filter by a product type's ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A product type ID.' })),
              )
              .meta({ description: 'Filter by product type IDs.' }),
          ])
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the product's creation date." })
          .exactOptional(),
        updated_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'An exact match.' })),
                  )
                  .meta({ description: 'Filter by multiple exact matches.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value to match.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The value not to match.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z.string().meta({ description: 'Filter by values not matching this parameter.' }),
                z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by an exact match.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The value to match.' })),
                          )
                          .meta({ description: 'Filter by multiple exact matches.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by values not matching this parameter.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({ description: 'Filter by values in this array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to not match' })),
                      )
                      .meta({ description: 'Filter by values not in this array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z
                          .string()
                          .meta({ description: 'Filter by values not matching this parameter' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ description: 'The values to not match.' })),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the values of this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description:
                          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The value to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that have overlapping values with this parameter.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description:
                          'Filter arrays that contain some of the values of this parameter.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'The values to match.' })),
                      )
                      .meta({
                        description: 'Filter arrays that contain all values of this parameter.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({
                        description:
                          'Filter by whether a value for this parameter exists (not `null`).',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'The values to not match.' })),
                  )
                  .meta({ description: 'Filter by values not matching those in this parameter.' }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The values to match.' })),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by the product's update date." })
          .exactOptional(),
        region_id: z
          .string()
          .meta({
            description:
              "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
              description: "Storefront guide: How to show product variants' prices with taxes.",
            },
          })
          .exactOptional(),
        province: z
          .string()
          .meta({
            description:
              'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
            examples: ['us-ca'],
            externalDocs: {
              url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
              description: 'Learn more about ISO 3166-2',
            },
          })
          .exactOptional(),
        sales_channel_id: z
          .union([
            z
              .string()
              .meta({ description: 'The ID of a sales channel to retrieve products in it.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A sales channel's ID." })),
              )
              .meta({ description: 'The IDs of sales channels to retrieve products in them.' }),
          ])
          .exactOptional(),
        category_id: z
          .union([
            z
              .string()
              .meta({ description: 'The ID of a product category to retrieve products in it.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A product category's ID." })),
              )
              .meta({ description: 'The ID of product categories to retrieve products in them.' }),
          ])
          .exactOptional(),
        variants: z
          .intersection(
            z
              .object({
                sku: z
                  .union([
                    z.string().meta({ description: "The variant's SKU." }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: 'A variant SKU.' })),
                      )
                      .meta({ description: "The variant's SKUs." }),
                  ])
                  .exactOptional(),
                manage_inventory: z
                  .stringbool()
                  .meta({
                    description: "Filter by whether Medusa manages the variant's inventory.",
                  })
                  .exactOptional(),
                allow_backorder: z
                  .stringbool()
                  .meta({
                    description: 'Filter by whether backorders are allowed for the variant.',
                  })
                  .exactOptional(),
                product_id: z
                  .union([
                    z.string().meta({ description: "Filter by the variant's product ID." }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: "A variant's product ID." })),
                      )
                      .meta({ description: "Filter by the variant's product IDs." }),
                  ])
                  .exactOptional(),
                q: z
                  .string()
                  .meta({
                    description: "Search term to filter the variant's searchable properties.",
                  })
                  .exactOptional(),
                id: z
                  .union([
                    z.string().meta({ description: "Filter by the variant's ID." }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: "A variant's ID." })),
                      )
                      .meta({ description: "Filter by the variant's IDs." }),
                  ])
                  .exactOptional(),
                options: z
                  .object({
                    value: z
                      .string()
                      .meta({ description: "Filter by the option's value." })
                      .exactOptional(),
                    option_id: z
                      .string()
                      .meta({ description: "Filter by the option's option ID." })
                      .exactOptional(),
                  })
                  .meta({ description: "Filter by the variant's options." })
                  .exactOptional(),
                created_at: z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by exact value.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .meta({ description: 'Filter by exact value.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by not equal to the given value.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'Filter by values included in the given array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'Filter by values not included in the given array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z.string().meta({ description: 'Filter by not equal to the given value.' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({ description: 'Filter by values greater than the given value.' })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description: 'Filter by values greater than or equal to the given value.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({ description: 'Filter by values less than the given value.' })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description: 'Filter by values less than or equal to the given value.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({ description: 'Filter by whether a value exists or not.' })
                      .exactOptional(),
                  })
                  .meta({ description: "The variant's created at." })
                  .exactOptional(),
                updated_at: z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by exact value.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .meta({ description: 'Filter by exact value.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by not equal to the given value.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'Filter by values included in the given array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'Filter by values not included in the given array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z.string().meta({ description: 'Filter by not equal to the given value.' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({ description: 'Filter by values greater than the given value.' })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description: 'Filter by values greater than or equal to the given value.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({ description: 'Filter by values less than the given value.' })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description: 'Filter by values less than or equal to the given value.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({ description: 'Filter by whether a value exists or not.' })
                      .exactOptional(),
                  })
                  .meta({ description: "The variant's updated at." })
                  .exactOptional(),
                deleted_at: z
                  .object({
                    $and: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $or: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.object({})),
                      )
                      .meta({
                        description:
                          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                      })
                      .exactOptional(),
                    $eq: z
                      .union([
                        z.string().meta({ description: 'Filter by exact value.' }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .meta({ description: 'Filter by exact value.' }),
                      ])
                      .exactOptional(),
                    $ne: z
                      .string()
                      .meta({ description: 'Filter by not equal to the given value.' })
                      .exactOptional(),
                    $in: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'Filter by values included in the given array.' })
                      .exactOptional(),
                    $nin: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({ description: 'Filter by values not included in the given array.' })
                      .exactOptional(),
                    $not: z
                      .union([
                        z.string().meta({ description: 'Filter by not equal to the given value.' }),
                        z
                          .object({})
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .meta({
                            description:
                              'Filter by values not matching the conditions in this parameter.',
                          }),
                      ])
                      .exactOptional(),
                    $gt: z
                      .string()
                      .meta({ description: 'Filter by values greater than the given value.' })
                      .exactOptional(),
                    $gte: z
                      .string()
                      .meta({
                        description: 'Filter by values greater than or equal to the given value.',
                      })
                      .exactOptional(),
                    $lt: z
                      .string()
                      .meta({ description: 'Filter by values less than the given value.' })
                      .exactOptional(),
                    $lte: z
                      .string()
                      .meta({
                        description: 'Filter by values less than or equal to the given value.',
                      })
                      .exactOptional(),
                    $like: z
                      .string()
                      .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
                      .exactOptional(),
                    $re: z
                      .string()
                      .meta({ description: 'Apply a regex filter. Useful for strings only.' })
                      .exactOptional(),
                    $ilike: z
                      .string()
                      .meta({
                        description:
                          'Apply a case-insensitive `like` filter. Useful for strings only.',
                      })
                      .exactOptional(),
                    $fulltext: z
                      .string()
                      .meta({ description: 'Filter to apply on full-text properties.' })
                      .exactOptional(),
                    $overlap: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'Filter to apply on array properties to find overlapping values.',
                      })
                      .exactOptional(),
                    $contains: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $contained: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string()),
                      )
                      .meta({
                        description:
                          'Filter to apply on array properties to find contained values.',
                      })
                      .exactOptional(),
                    $exists: z
                      .stringbool()
                      .meta({ description: 'Filter by whether a value exists or not.' })
                      .exactOptional(),
                  })
                  .meta({ description: "The variant's deleted at." })
                  .exactOptional(),
                limit: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({
                    description: 'Limit the number of items returned in the list.',
                    externalDocs: { url: '#pagination' },
                  })
                  .exactOptional(),
                offset: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({
                    description: 'The number of items to skip when retrieving a list.',
                    externalDocs: { url: '#pagination' },
                  })
                  .exactOptional(),
                order: z
                  .string()
                  .meta({
                    description:
                      'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
                    externalDocs: { url: '#pagination' },
                  })
                  .exactOptional(),
                with_deleted: z
                  .stringbool()
                  .meta({ description: "The variant's with deleted." })
                  .exactOptional(),
                fields: z
                  .string()
                  .meta({
                    description:
                      'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
                    externalDocs: { url: '#select-fields-and-relations' },
                  })
                  .exactOptional(),
                $and: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.object({})),
                  )
                  .meta({
                    description:
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  })
                  .exactOptional(),
                $or: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.object({})),
                  )
                  .meta({
                    description:
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  })
                  .exactOptional(),
              })
              .meta({ description: "The product's variants." }),
            z
              .object({
                sku: z
                  .union([
                    z.string().meta({ description: "Filter by the variant's sku." }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: "A variant's sku." })),
                      )
                      .meta({ description: "Filter by the variant's skus." }),
                  ])
                  .exactOptional(),
                ean: z
                  .union([
                    z.string().meta({ description: "Filter by the variant's ean." }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: "A variant's ean." })),
                      )
                      .meta({ description: "Filter by the variant's eans." }),
                  ])
                  .exactOptional(),
                upc: z
                  .union([
                    z.string().meta({ description: "Filter by the variant's upc." }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: "A variant's upc." })),
                      )
                      .meta({ description: "Filter by the variant's upcs." }),
                  ])
                  .exactOptional(),
                barcode: z
                  .union([
                    z.string().meta({ description: "Filter by the variant's barcode." }),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ description: "A variant's barcode." })),
                      )
                      .meta({ description: "Filter by the variant's barcodes." }),
                  ])
                  .exactOptional(),
              })
              .meta({ description: 'Filter the products by their variants.' }),
          )
          .exactOptional(),
        country_code: z
          .string()
          .meta({ description: "The product's country code." })
          .exactOptional(),
        cart_id: z.string().meta({ description: "The product's cart id." }).exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        external_id: z
          .union([
            z.string().meta({ description: "Filter by a product's external ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The external ID.' })),
              )
              .meta({ description: 'Filter by external IDs.' }),
          ])
          .exactOptional(),
        option_value_id: z
          .union([
            z
              .string()
              .meta({
                description:
                  'Filter by a product option value ID to retrieve products that have variants with that option value.',
              }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The product option value ID.' })),
              )
              .meta({
                description:
                  'Filter by product option value IDs to retrieve products that have variants with those option values.',
              }),
          ])
          .exactOptional(),
        option_id: z
          .union([
            z
              .string()
              .meta({
                description:
                  'Filter by a product option ID to retrieve products that have variants with that option.',
              }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'The product option ID.' })),
              )
              .meta({
                description:
                  'Filter by product option IDs to retrieve products that have variants with those options.',
              }),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreProductResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        region_id: z
          .string()
          .meta({
            description:
              "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
              description: "Storefront guide: How to show product variants' prices with taxes.",
            },
          })
          .exactOptional(),
        country_code: z
          .string()
          .meta({
            description:
              "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
          })
          .exactOptional(),
        province: z
          .string()
          .meta({
            description:
              'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
            examples: ['us-ca'],
            externalDocs: {
              url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
              description: 'Learn more about ISO 3166-2',
            },
          })
          .exactOptional(),
        cart_id: z
          .string()
          .meta({
            description:
              "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
                z.intersection(
                  z
                    .object({
                      limit: z
                        .number()
                        .meta({ description: 'The maximum number of items returned.' }),
                      offset: z
                        .number()
                        .meta({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                      count: z.number().meta({ description: 'The total number of items.' }),
                    })
                    .meta({ description: 'The paginated list of regions.' }),
                  z
                    .object({
                      regions: z
                        .array(StoreRegionSchema)
                        .meta({ description: 'The list of regions.' }),
                    })
                    .meta({ description: 'The paginated list of regions.' }),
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          })
          .exactOptional(),
        q: z
          .string()
          .meta({ description: "Search term to filter the region's searchable properties." })
          .exactOptional(),
        id: z
          .union([
            z.string().meta({ description: "Filter by a region's ID." }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A region's ID." })),
              )
              .meta({ description: 'Filter by region IDs.' }),
          ])
          .exactOptional(),
        name: z
          .union([
            z.string().meta({ description: 'Filter by a region name.' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: "A region's name." })),
              )
              .meta({ description: 'Filter by region names.' }),
          ])
          .exactOptional(),
        currency_code: z
          .union([
            z
              .string()
              .meta({
                description: 'Filter by a currency code to retrieve regions that use that code.',
              }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'A currency code.' })),
              )
              .meta({
                description:
                  'Filter by currency codes to retrieve regions that use one of these codes.',
              }),
          ])
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
                z
                  .object({ region: StoreRegionSchema })
                  .meta({ description: "The region's details." }),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
                z.intersection(
                  z
                    .object({
                      limit: z
                        .number()
                        .meta({ description: 'The maximum number of items returned.' }),
                      offset: z
                        .number()
                        .meta({
                          description:
                            'The number of items skipped before retrieving the returned items.',
                        }),
                      count: z.number().meta({ description: 'The total number of items.' }),
                    })
                    .meta({ description: 'The paginated list of return reasons.' }),
                  z
                    .object({
                      return_reasons: z
                        .array(StoreReturnReasonSchema)
                        .meta({ description: 'The list of return reasons.' }),
                    })
                    .meta({ description: 'The paginated list of return reasons.' }),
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreReturnReasonResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreReturnResponseSchema) } },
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
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreCreateReturnSchema),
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
                z
                  .object({
                    results: z
                      .array(
                        z
                          .object({
                            hits: z
                              .array(
                                z
                                  .object({
                                    id: z
                                      .string()
                                      .meta({
                                        description:
                                          "The value of the index's primary key for this document. `query.search` uses\nit to hydrate the rest of the entity through `query.graph`.",
                                      }),
                                    score: z
                                      .number()
                                      .meta({
                                        description:
                                          "The hit's relevance score. It's only returned when the query enables `include_score`.",
                                      })
                                      .exactOptional(),
                                    document: z
                                      .object({})
                                      .meta({
                                        description:
                                          'The retrievable fields the search engine returned for this document.',
                                      }),
                                    highlights: z
                                      .object({})
                                      .meta({
                                        description:
                                          "The highlighted fragments of the matched fields, keyed by each field's dotted path. They're only returned when the query enables `highlight`.",
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'A document matching the query.' }),
                              )
                              .meta({
                                description:
                                  "The documents matching the query, ordered by the query's sort or by relevance.",
                              }),
                            facets: z
                              .object({})
                              .meta({
                                description:
                                  'The computed facets, keyed by the field they were requested on.',
                              })
                              .exactOptional(),
                            metadata: SearchResultMetadataSchema,
                            provider_metadata: z
                              .object({})
                              .meta({
                                description:
                                  'Extra details the search provider returned, passed through as-is.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'The results of one of the posted queries.' }),
                      )
                      .meta({
                        description:
                          'The results of the posted queries, in the order they were sent in.',
                      }),
                  })
                  .meta({ description: 'The results of the search queries.' }),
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
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store/publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z
          .object({
            queries: z
              .array(
                z.intersection(
                  z
                    .object({
                      entity: z
                        .string()
                        .meta({
                          description:
                            'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                        }),
                      fields: z
                        .array(z.string().meta({ description: "A field's dotted path." }))
                        .meta({
                          description:
                            'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                        })
                        .exactOptional(),
                      filters: z
                        .intersection(
                          z
                            .object({
                              $and: z
                                .array(z.object({}))
                                .meta({
                                  description:
                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                })
                                .exactOptional(),
                              $or: z
                                .array(z.object({}))
                                .meta({
                                  description:
                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                })
                                .exactOptional(),
                              $not: z
                                .intersection(
                                  z
                                    .object({
                                      $and: z
                                        .array(z.object({}))
                                        .meta({
                                          description:
                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                        })
                                        .exactOptional(),
                                      $or: z
                                        .array(z.object({}))
                                        .meta({
                                          description:
                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                        })
                                        .exactOptional(),
                                      $not: z
                                        .intersection(
                                          z
                                            .object({
                                              $and: z
                                                .array(z.object({}))
                                                .meta({
                                                  description:
                                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                })
                                                .exactOptional(),
                                              $or: z
                                                .array(z.object({}))
                                                .meta({
                                                  description:
                                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                })
                                                .exactOptional(),
                                              $not: z
                                                .intersection(
                                                  z
                                                    .object({
                                                      $and: z
                                                        .array(z.object({}))
                                                        .meta({
                                                          description:
                                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                        })
                                                        .exactOptional(),
                                                      $or: z
                                                        .array(z.object({}))
                                                        .meta({
                                                          description:
                                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                        })
                                                        .exactOptional(),
                                                      $not: z
                                                        .intersection(
                                                          z
                                                            .object({})
                                                            .meta({
                                                              description:
                                                                'Filter by values not matching the conditions in this parameter.',
                                                            }),
                                                          z
                                                            .object({})
                                                            .meta({
                                                              description:
                                                                'Filter by values not matching the conditions in this parameter.',
                                                            }),
                                                        )
                                                        .exactOptional(),
                                                      q: z
                                                        .string()
                                                        .meta({
                                                          description:
                                                            'The free-text query to match the documents against.',
                                                        })
                                                        .exactOptional(),
                                                    })
                                                    .meta({
                                                      description:
                                                        'Filter by values not matching the conditions in this parameter.',
                                                    }),
                                                  z
                                                    .object({})
                                                    .meta({
                                                      description:
                                                        'Filter by values not matching the conditions in this parameter.',
                                                    }),
                                                )
                                                .exactOptional(),
                                              q: z
                                                .string()
                                                .meta({
                                                  description:
                                                    'The free-text query to match the documents against.',
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({
                                              description:
                                                'Filter by values not matching the conditions in this parameter.',
                                            }),
                                          z
                                            .object({})
                                            .meta({
                                              description:
                                                'Filter by values not matching the conditions in this parameter.',
                                            }),
                                        )
                                        .exactOptional(),
                                      q: z
                                        .string()
                                        .meta({
                                          description:
                                            'The free-text query to match the documents against.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }),
                                  z
                                    .object({})
                                    .meta({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }),
                                )
                                .exactOptional(),
                              q: z
                                .string()
                                .meta({
                                  description:
                                    'The free-text query to match the documents against.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'The filters to apply, including the free-text query as `q`.',
                            }),
                          z
                            .object({})
                            .meta({
                              description:
                                'The filters to apply, including the free-text query as `q`.',
                            }),
                        )
                        .exactOptional(),
                      pagination: SearchPaginationSchema.exactOptional(),
                    })
                    .meta({
                      description:
                        "A single query to run against one of the store's search indexes.",
                    }),
                  z
                    .object({ search_options: SearchOptionsSchema.exactOptional() })
                    .meta({
                      description:
                        'The options changing how the query is matched, scored, and aggregated.',
                    }),
                ),
              )
              .meta({
                description: 'The queries to run, in the order their results are returned in.',
              }),
          })
          .meta({
            description: 'A batch of queries to run in one round-trip to the search engine.',
          }),
        z.intersection(
          z
            .object({
              entity: z
                .string()
                .meta({
                  description:
                    'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                }),
              fields: z
                .array(z.string().meta({ description: "A field's dotted path." }))
                .meta({
                  description:
                    'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                })
                .exactOptional(),
              filters: z
                .intersection(
                  z
                    .object({
                      $and: z
                        .array(z.object({}))
                        .meta({
                          description:
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                        })
                        .exactOptional(),
                      $or: z
                        .array(z.object({}))
                        .meta({
                          description:
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                        })
                        .exactOptional(),
                      $not: z
                        .intersection(
                          z
                            .object({
                              $and: z
                                .array(z.object({}))
                                .meta({
                                  description:
                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                })
                                .exactOptional(),
                              $or: z
                                .array(z.object({}))
                                .meta({
                                  description:
                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                })
                                .exactOptional(),
                              $not: z
                                .intersection(
                                  z
                                    .object({
                                      $and: z
                                        .array(z.object({}))
                                        .meta({
                                          description:
                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                        })
                                        .exactOptional(),
                                      $or: z
                                        .array(z.object({}))
                                        .meta({
                                          description:
                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                        })
                                        .exactOptional(),
                                      $not: z
                                        .intersection(
                                          z
                                            .object({
                                              $and: z
                                                .array(z.object({}))
                                                .meta({
                                                  description:
                                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                })
                                                .exactOptional(),
                                              $or: z
                                                .array(z.object({}))
                                                .meta({
                                                  description:
                                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                })
                                                .exactOptional(),
                                              $not: z
                                                .intersection(
                                                  z
                                                    .object({
                                                      $and: z
                                                        .array(z.object({}))
                                                        .meta({
                                                          description:
                                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                        })
                                                        .exactOptional(),
                                                      $or: z
                                                        .array(z.object({}))
                                                        .meta({
                                                          description:
                                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                        })
                                                        .exactOptional(),
                                                      $not: z
                                                        .intersection(
                                                          z
                                                            .object({})
                                                            .meta({
                                                              description:
                                                                'Filter by values not matching the conditions in this parameter.',
                                                            }),
                                                          z
                                                            .object({})
                                                            .meta({
                                                              description:
                                                                'Filter by values not matching the conditions in this parameter.',
                                                            }),
                                                        )
                                                        .exactOptional(),
                                                      q: z
                                                        .string()
                                                        .meta({
                                                          description:
                                                            'The free-text query to match the documents against.',
                                                        })
                                                        .exactOptional(),
                                                    })
                                                    .meta({
                                                      description:
                                                        'Filter by values not matching the conditions in this parameter.',
                                                    }),
                                                  z
                                                    .object({})
                                                    .meta({
                                                      description:
                                                        'Filter by values not matching the conditions in this parameter.',
                                                    }),
                                                )
                                                .exactOptional(),
                                              q: z
                                                .string()
                                                .meta({
                                                  description:
                                                    'The free-text query to match the documents against.',
                                                })
                                                .exactOptional(),
                                            })
                                            .meta({
                                              description:
                                                'Filter by values not matching the conditions in this parameter.',
                                            }),
                                          z
                                            .object({})
                                            .meta({
                                              description:
                                                'Filter by values not matching the conditions in this parameter.',
                                            }),
                                        )
                                        .exactOptional(),
                                      q: z
                                        .string()
                                        .meta({
                                          description:
                                            'The free-text query to match the documents against.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }),
                                  z
                                    .object({})
                                    .meta({
                                      description:
                                        'Filter by values not matching the conditions in this parameter.',
                                    }),
                                )
                                .exactOptional(),
                              q: z
                                .string()
                                .meta({
                                  description:
                                    'The free-text query to match the documents against.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Filter by values not matching the conditions in this parameter.',
                            }),
                          z
                            .object({})
                            .meta({
                              description:
                                'Filter by values not matching the conditions in this parameter.',
                            }),
                        )
                        .exactOptional(),
                      q: z
                        .string()
                        .meta({
                          description: 'The free-text query to match the documents against.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'The filters to apply, including the free-text query as `q`.',
                    }),
                  z
                    .object({})
                    .meta({
                      description: 'The filters to apply, including the free-text query as `q`.',
                    }),
                )
                .exactOptional(),
              pagination: SearchPaginationSchema.exactOptional(),
            })
            .meta({
              description: "A single query to run against one of the store's search indexes.",
            }),
          z
            .object({ search_options: SearchOptionsSchema.exactOptional() })
            .meta({
              description: 'The options changing how the query is matched, scored, and aggregated.',
            }),
        ),
      ]),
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
            'application/json': { schema: resolver(StoreShippingOptionListResponseSchema) },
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
      z.object({
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
          })
          .exactOptional(),
        cart_id: z
          .string()
          .meta({ description: 'The ID of the cart to retrieve its shipping options.' }),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        is_return: z
          .stringbool()
          .meta({ description: 'Whether the shipping option can be used for returns.' })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(StoreShippingOptionResponseSchema) } },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          cart_id: z
            .string()
            .meta({ description: 'The ID of the cart the shipping option is used in.' }),
          data: z
            .object({})
            .meta({
              description:
                "Custom data that's useful for the fulfillment provider to calculate the price.",
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
              },
            })
            .exactOptional(),
        })
        .meta({ description: "The calculation's details." }),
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
            'application/json': { schema: resolver(StoreStoreCreditAccountsResponseSchema) },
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
      z.object({
        currency_code: z
          .string()
          .meta({
            description: "Filter by the store credit account's currency code.",
            examples: ['usd'],
          })
          .exactOptional(),
        created_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                  )
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values in this array.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .string()
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                    ),
                  )
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                ),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by a store credit account's creation date." })
          .exactOptional(),
        updated_at: z
          .object({
            $and: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $or: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.object({})),
              )
              .meta({
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              })
              .exactOptional(),
            $eq: z
              .union([
                z.string().meta({ description: 'Filter by an exact match.' }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ description: 'Filter by an exact match.' })),
                  )
                  .meta({ description: 'Filter by an exact match.' }),
              ])
              .exactOptional(),
            $ne: z
              .string()
              .meta({ description: 'Filter by values not equal to this parameter.' })
              .exactOptional(),
            $in: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values in this array.' })),
              )
              .meta({ description: 'Filter by values in this array.' })
              .exactOptional(),
            $nin: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().meta({ description: 'Filter by values not in this array.' })),
              )
              .meta({ description: 'Filter by values not in this array.' })
              .exactOptional(),
            $not: z
              .union([
                z
                  .string()
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .object({})
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
                z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z
                        .string()
                        .meta({
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        }),
                    ),
                  )
                  .meta({
                    description: 'Filter by values not matching the conditions in this parameter.',
                  }),
              ])
              .exactOptional(),
            $gt: z
              .string()
              .meta({
                description:
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $gte: z
              .string()
              .meta({
                description:
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lt: z
              .string()
              .meta({
                description:
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $lte: z
              .string()
              .meta({
                description:
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
              })
              .exactOptional(),
            $like: z
              .string()
              .meta({ description: 'Apply a `like` filter. Useful for strings only.' })
              .exactOptional(),
            $re: z
              .string()
              .meta({ description: 'Apply a regex filter. Useful for strings only.' })
              .exactOptional(),
            $ilike: z
              .string()
              .meta({
                description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
              })
              .exactOptional(),
            $fulltext: z
              .string()
              .meta({ description: 'Filter to apply on full-text properties.' })
              .exactOptional(),
            $overlap: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that have overlapping values with this parameter.',
              })
              .exactOptional(),
            $contains: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                ),
              )
              .meta({
                description: 'Filter arrays that contain some of the values of this parameter.',
              })
              .exactOptional(),
            $contained: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .string()
                    .meta({
                      description: 'Filter arrays that contain all values of this parameter.',
                    }),
                ),
              )
              .meta({ description: 'Filter arrays that contain all values of this parameter.' })
              .exactOptional(),
            $exists: z
              .stringbool()
              .meta({
                description: 'Filter by whether a value for this parameter exists (not `null`).',
              })
              .exactOptional(),
          })
          .meta({ description: "Filter by a store credit account's update date." })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'Limit the number of items returned in the list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The number of items to skip when retrieving a list.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        order: z
          .string()
          .meta({
            description:
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            externalDocs: { url: '#pagination' },
          })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description:
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            externalDocs: { url: '#select-fields-and-relations' },
          })
          .exactOptional(),
        $and: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        $or: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
        with_deleted: z
          .stringbool()
          .meta({ description: 'Whether to include deleted records in the result.' })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(StoreClaimStoreCreditAccountResponseSchema) },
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
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator('json', StoreClaimStoreCreditAccountParamsSchema),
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
            'application/json': { schema: resolver(StoreStoreCreditAccountResponseSchema) },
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-publishable-api-key': z
          .string()
          .meta({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        'x-medusa-locale': z
          .string()
          .meta({
            examples: ['en-US'],
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
              description: 'Learn more in the Serve Translations in Storefront guide.',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
