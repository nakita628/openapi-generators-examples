import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreAddGiftCardToCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/gift-cards',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreRemoveGiftCardFromCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string(), line_id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string(), line_id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreCartAddPromotionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/promotions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreCartRemovePromotionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/shipping-methods',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreAddStoreCreditsToCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/taxes',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ code: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreCreateCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreUpdateCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreCreateCustomerAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', z.object({ address_id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ address_id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreUpdateCustomerAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', z.object({ address_id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ idOrCode: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreAcceptOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/cancel',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreDeclineOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/request',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreRequestOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections',
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreCreatePaymentCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreInitializePaymentSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions/:session_id',
    sValidator('param', z.object({ id: z.string(), session_id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreUpdatePaymentSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/payment-providers',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreCreateReturnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/search',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', StoreClaimStoreCreditAccountParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator(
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
