import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.intersect([
          StoreCreateCartSchema,
          v.pipe(
            v.partial(
              v.object({
                additional_data: v.pipe(
                  v.object({}),
                  v.description(
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  ),
                ),
              }),
            ),
            v.description("The cart's details."),
          ),
        ]),
        v.description("The cart's details."),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/carts/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.intersect([
          UpdateCartDataSchema,
          v.pipe(
            v.partial(
              v.object({
                additional_data: v.pipe(
                  v.object({}),
                  v.description(
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  ),
                ),
              }),
            ),
            v.description('The properties to update in the cart item.'),
          ),
        ]),
        v.description('The properties to update in the cart item.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/complete',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/customer',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            additional_data: v.pipe(
              v.object({}),
              v.description(
                'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
              ),
            ),
          }),
        ),
        v.description('Optional additional data to pass to the underlying workflow.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/gift-cards',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreAddGiftCardToCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/gift-cards',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreRemoveGiftCardFromCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              variant_id: v.pipe(
                v.string(),
                v.description('The ID of the product variant to add as a line item.'),
              ),
              quantity: v.pipe(v.number(), v.description("The item's quantity.")),
              metadata: v.optional(
                v.pipe(
                  v.object({}),
                  v.description("The item's metadata, can hold custom key-value pairs."),
                ),
              ),
            }),
            v.description('The details of the line item to add.'),
          ),
          v.pipe(
            v.partial(
              v.object({
                additional_data: v.pipe(
                  v.object({}),
                  v.description(
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  ),
                ),
              }),
            ),
            v.description('The details of the line item to add.'),
          ),
        ]),
        v.description('The details of the line item to add.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items/:line_id',
    sValidator('param', v.object({ id: v.string(), line_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.intersect([
          v.pipe(
            v.object({
              quantity: v.pipe(v.number(), v.description("The item's quantity.")),
              metadata: v.optional(
                v.pipe(
                  v.object({}),
                  v.description("The item's metadata, can hold custom key-value pairs."),
                ),
              ),
            }),
            v.description('The details to update in the line item.'),
          ),
          v.pipe(
            v.partial(
              v.object({
                additional_data: v.pipe(
                  v.object({}),
                  v.description(
                    'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                  ),
                ),
              }),
            ),
            v.description('The details to update in the line item.'),
          ),
        ]),
        v.description('The details to update in the line item.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/line-items/:line_id',
    sValidator('param', v.object({ id: v.string(), line_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/promotions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreCartAddPromotionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/promotions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreCartRemovePromotionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/shipping-methods',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.union([
          v.intersect([
            StoreAddCartShippingMethodsBaseSchema,
            v.pipe(
              v.partial(
                v.object({
                  additional_data: v.pipe(
                    v.object({}),
                    v.description(
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    ),
                  ),
                }),
              ),
              v.description("The shipping method's details."),
            ),
          ]),
          v.intersect([
            v.pipe(
              v.array(StoreAddCartShippingMethodsBaseSchema),
              v.description('An array of shipping methods to add to the cart.'),
            ),
            v.pipe(
              v.partial(
                v.object({
                  additional_data: v.pipe(
                    v.object({}),
                    v.description(
                      'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
                    ),
                  ),
                }),
              ),
              v.description("The shipping method's details."),
            ),
          ]),
        ]),
        v.description("The shipping method's details."),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/store-credits',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreAddStoreCreditsToCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/taxes',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          title: v.union([
            v.pipe(v.string(), v.description("Filter by a collection's title.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A title.'))),
              ),
              v.description('Filter by collection titles.'),
            ),
          ]),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the collection's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the collection's update date."),
          ),
          handle: v.union([
            v.pipe(v.string(), v.description("Filter by a collection's handle.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A handle.'))),
              ),
              v.description('Filter by collection handles.'),
            ),
          ]),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the collection's searchable properties."),
          ),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a collection's ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("The collection's ID."))),
              ),
              v.description('Filter by collection IDs.'),
            ),
          ]),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a collection's external id.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A collection's external id."))),
              ),
              v.description('Filter by collection external ids.'),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the currency's searchable properties."),
          ),
          code: v.union([
            v.pipe(v.string(), v.description('Filter by a currency code.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A currency code.'))),
              ),
              v.description('Filter by currency codes.'),
            ),
          ]),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies/:code',
    sValidator('param', v.object({ code: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreCreateCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreUpdateCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses',
    sValidator(
      'query',
      v.partial(
        v.object({
          city: v.union([
            v.pipe(v.string(), v.description('Filter by a city.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A city.'))),
              ),
              v.description('Filter by cities.'),
            ),
          ]),
          postal_code: v.union([
            v.pipe(v.string(), v.description('Filter by a postal code.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A postal code.'))),
              ),
              v.description('Filter by postal codes.'),
            ),
          ]),
          country_code: v.union([
            v.pipe(v.string(), v.description('Filter by a country code.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A country code.'))),
              ),
              v.description('Filter by country codes.'),
            ),
          ]),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the address's searchable properties."),
          ),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("The customer's with deleted."),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreCreateCustomerAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', v.object({ address_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', v.object({ address_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreUpdateCustomerAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/customers/me/addresses/:address_id',
    sValidator('param', v.object({ address_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/gift-cards/:idOrCode',
    sValidator('param', v.object({ idOrCode: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/locales',
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          id: v.union([
            v.pipe(v.string(), v.description('Filter by an order ID.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('An order ID.'))),
              ),
              v.description('Filter by order IDs.'),
            ),
          ]),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description("The order's $and."),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description("The order's $or."),
          ),
          status: v.union([
            v.pipe(
              v.picklist([
                'canceled',
                'requires_action',
                'pending',
                'completed',
                'draft',
                'archived',
              ]),
              v.description("The order's status."),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.picklist([
                      'canceled',
                      'requires_action',
                      'pending',
                      'completed',
                      'draft',
                      'archived',
                    ]),
                    v.description("The status's details."),
                  ),
                ),
              ),
              v.description("The order's status."),
            ),
          ]),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/accept',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreAcceptOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/cancel',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/decline',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreDeclineOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/request',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreRequestOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreCreatePaymentCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreInitializePaymentSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions/:session_id',
    sValidator('param', v.object({ id: v.string(), session_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store/publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreUpdatePaymentSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/payment-providers',
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
        ),
        region_id: v.pipe(v.string(), v.description('Filter by a region ID.')),
        with_deleted: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the product category's properties."),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product category's ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A product category ID.'))),
              ),
              v.description('Filter by product category IDs.'),
            ),
          ]),
          description: v.union([
            v.pipe(
              v.string(),
              v.description(
                'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
              ),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A description.'))),
              ),
              v.description(
                'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              ),
            ),
          ]),
          handle: v.union([
            v.pipe(v.string(), v.description("Filter by a category's handle.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A handle.'))),
              ),
              v.description('Filter by category handles.'),
            ),
          ]),
          parent_category_id: v.union([
            v.pipe(
              v.string(),
              v.description('The ID of a category to retrieve its child categories.'),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A product category's ID."))),
              ),
              v.description('The ID of categories to retrieve their child categories.'),
            ),
          ]),
          include_ancestors_tree: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
            ),
          ),
          include_descendants_tree: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
            ),
          ),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the category's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the category's update date."),
          ),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description("The product category's $or."),
          ),
          name: v.union([
            v.pipe(v.string(), v.description('Filter by a product category name.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A product category name.'))),
              ),
              v.description('Filter by product category names.'),
            ),
          ]),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product category's external id.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A product category's external id."))),
              ),
              v.description('Filter by product category external ids.'),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          include_ancestors_tree: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
            ),
          ),
          include_descendants_tree: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
            ),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options',
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          q: v.pipe(
            v.string(),
            v.description("A search term to filter the product option's searchable fields."),
          ),
          title: v.union([
            v.pipe(v.string(), v.description("Filter by the product option's title.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A product option title.'))),
              ),
              v.description('Filter by multiple product option titles.'),
            ),
          ]),
          is_exclusive: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Filter by whether the product option is exclusive to a product or global.',
            ),
          ),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    ),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.string(), v.description('Filter by values not in this array.')),
                    ),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values not matching the conditions in this parameter.',
                          ),
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a product option's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    ),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.string(), v.description('Filter by values not in this array.')),
                    ),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values not matching the conditions in this parameter.',
                          ),
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a product option's update date."),
          ),
          deleted_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    ),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.string(), v.description('Filter by values not in this array.')),
                    ),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values not matching the conditions in this parameter.',
                          ),
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a product option's deletion date."),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("The product option's with deleted."),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product option's ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("The product option's ID."))),
              ),
              v.description('Filter by product option IDs.'),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          q: v.pipe(v.string(), v.description("Query to search product tag's searchable fields.")),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product tag's ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A product tag's ID."))),
              ),
              v.description('Filter by product tag IDs.'),
            ),
          ]),
          value: v.union([
            v.pipe(v.string(), v.description("Filter by a product tag's value.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A product tag's value."))),
              ),
              v.description('Filter by product tag values.'),
            ),
          ]),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the tag's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the tag's update date."),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product tag's external ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A product tag's external ID."))),
              ),
              v.description('Filter by product tag external IDs.'),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Query to search the product type's searchable fields."),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product type's ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A product type's ID."))),
              ),
              v.description('Filter by product type IDs.'),
            ),
          ]),
          value: v.union([
            v.pipe(v.string(), v.description("Filter by a product type's value.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A product type's value."))),
              ),
              v.description('Filter by product type values.'),
            ),
          ]),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the type's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the type's update date."),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product type's external ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A product type's external ID."))),
              ),
              v.description('Filter by product type external IDs.'),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-variants',
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          sku: v.union([
            v.pipe(v.string(), v.description("Filter by a product variant's sku.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("The product variant's sku."))),
              ),
              v.description('Filter by product variant skus.'),
            ),
          ]),
          manage_inventory: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter by whether Medusa manages inventory for the product variant.'),
          ),
          allow_backorder: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter by whether backorders are allowed for the product variant.'),
          ),
          product_id: v.union([
            v.pipe(v.string(), v.description('Filter by a product ID to retrieve its variants.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("The product's ID."))),
              ),
              v.description('Filter by product IDs to retrieve their variants.'),
            ),
          ]),
          q: v.pipe(
            v.string(),
            v.description('Query to search variants by their searchable fields.'),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a product variant's ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("The product variant's ID."))),
              ),
              v.description('Filter by product variant IDs.'),
            ),
          ]),
          options: v.pipe(
            v.partial(
              v.object({
                value: v.pipe(v.string(), v.description("The option's value.")),
                option_id: v.pipe(v.string(), v.description("The option's ID.")),
              }),
            ),
            v.description("Apply filters on the product variant's options."),
          ),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by exact value.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description('Filter by exact value.'),
                  ),
                ]),
                $ne: v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by values included in the given array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by values not included in the given array.'),
                ),
                $not: v.union([
                  v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than the given value.'),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than or equal to the given value.'),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description('Filter by values less than the given value.'),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description('Filter by values less than or equal to the given value.'),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter to apply on array properties to find overlapping values.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Filter by whether a value exists or not.'),
                ),
              }),
            ),
            v.description("Filter by the product variant's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by exact value.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description('Filter by exact value.'),
                  ),
                ]),
                $ne: v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by values included in the given array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by values not included in the given array.'),
                ),
                $not: v.union([
                  v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than the given value.'),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than or equal to the given value.'),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description('Filter by values less than the given value.'),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description('Filter by values less than or equal to the given value.'),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter to apply on array properties to find overlapping values.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Filter by whether a value exists or not.'),
                ),
              }),
            ),
            v.description("Filter by the product variant's last update date."),
          ),
          deleted_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by exact value.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description('Filter by exact value.'),
                  ),
                ]),
                $ne: v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by values included in the given array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter by values not included in the given array.'),
                ),
                $not: v.union([
                  v.pipe(v.string(), v.description('Filter by not equal to the given value.')),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than the given value.'),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description('Filter by values greater than or equal to the given value.'),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description('Filter by values less than the given value.'),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description('Filter by values less than or equal to the given value.'),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter to apply on array properties to find overlapping values.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Filter to apply on array properties to find contained values.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Filter by whether a value exists or not.'),
                ),
              }),
            ),
            v.description("Filter by the product variant's deletion date."),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("The product variant's with deleted."),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the product's searchable properties."),
          ),
          id: v.union([
            v.pipe(v.string(), v.description('Filter by a product ID.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A product ID.'))),
              ),
              v.description('Filter by product IDs.'),
            ),
          ]),
          title: v.union([
            v.pipe(v.string(), v.description('Filter by a title.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A title.'))),
              ),
              v.description('Filter by titles.'),
            ),
          ]),
          handle: v.union([
            v.pipe(v.string(), v.description('Filter by a product handle.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A product handle.'))),
              ),
              v.description('Filter by product handles.'),
            ),
          ]),
          is_giftcard: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether the product is a gift card.'),
          ),
          collection_id: v.pipe(
            v.any(),
            v.description("Filter by a collection's ID to retrieve the products in it."),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
                description: "Storefront guide: Retrieve a collection's products.",
              },
            }),
          ),
          tag_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product tag's ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A product tag ID.'))),
              ),
              v.description('Filter by product tag IDs.'),
            ),
          ]),
          type_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product type's ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A product type ID.'))),
              ),
              v.description('Filter by product type IDs.'),
            ),
          ]),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the product's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('An exact match.'))),
                    ),
                    v.description('Filter by multiple exact matches.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value to match.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The value not to match.'))),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description('Filter by values not matching this parameter.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by an exact match.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.pipe(v.string(), v.description('The value to match.'))),
                            ),
                            v.description('Filter by multiple exact matches.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by values not matching this parameter.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description('Filter by values in this array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to not match'))),
                          ),
                          v.description('Filter by values not in this array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by values not matching this parameter'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(v.string(), v.description('The values to not match.')),
                              ),
                            ),
                            v.description(
                              'Filter by values not matching the values of this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                          ),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The value to match.'))),
                          ),
                          v.description(
                            'Filter arrays that have overlapping values with this parameter.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description(
                            'Filter arrays that contain some of the values of this parameter.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.description('The values to match.'))),
                          ),
                          v.description('Filter arrays that contain all values of this parameter.'),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'Filter by whether a value for this parameter exists (not `null`).',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('The values to not match.'))),
                    ),
                    v.description('Filter by values not matching those in this parameter.'),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('The values to match.'))),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by the product's update date."),
          ),
          region_id: v.pipe(
            v.string(),
            v.description(
              "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
            ),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          province: v.pipe(
            v.string(),
            v.description(
              'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
            ),
            v.metadata({
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          sales_channel_id: v.union([
            v.pipe(
              v.string(),
              v.description('The ID of a sales channel to retrieve products in it.'),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A sales channel's ID."))),
              ),
              v.description('The IDs of sales channels to retrieve products in them.'),
            ),
          ]),
          category_id: v.union([
            v.pipe(
              v.string(),
              v.description('The ID of a product category to retrieve products in it.'),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A product category's ID."))),
              ),
              v.description('The ID of product categories to retrieve products in them.'),
            ),
          ]),
          variants: v.intersect([
            v.pipe(
              v.partial(
                v.object({
                  sku: v.union([
                    v.pipe(v.string(), v.description("The variant's SKU.")),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.description('A variant SKU.'))),
                      ),
                      v.description("The variant's SKUs."),
                    ),
                  ]),
                  manage_inventory: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description("Filter by whether Medusa manages the variant's inventory."),
                  ),
                  allow_backorder: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Filter by whether backorders are allowed for the variant.'),
                  ),
                  product_id: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's product ID.")),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.description("A variant's product ID."))),
                      ),
                      v.description("Filter by the variant's product IDs."),
                    ),
                  ]),
                  q: v.pipe(
                    v.string(),
                    v.description("Search term to filter the variant's searchable properties."),
                  ),
                  id: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's ID.")),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.description("A variant's ID."))),
                      ),
                      v.description("Filter by the variant's IDs."),
                    ),
                  ]),
                  options: v.pipe(
                    v.partial(
                      v.object({
                        value: v.pipe(v.string(), v.description("Filter by the option's value.")),
                        option_id: v.pipe(
                          v.string(),
                          v.description("Filter by the option's option ID."),
                        ),
                      }),
                    ),
                    v.description("Filter by the variant's options."),
                  ),
                  created_at: v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by exact value.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description('Filter by exact value.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by not equal to the given value.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('Filter by values included in the given array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('Filter by values not included in the given array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by not equal to the given value.'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description('Filter by values greater than the given value.'),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to the given value.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description('Filter by values less than the given value.'),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description('Filter by values less than or equal to the given value.'),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Filter to apply on array properties to find overlapping values.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('Filter by whether a value exists or not.'),
                        ),
                      }),
                    ),
                    v.description("The variant's created at."),
                  ),
                  updated_at: v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by exact value.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description('Filter by exact value.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by not equal to the given value.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('Filter by values included in the given array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('Filter by values not included in the given array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by not equal to the given value.'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description('Filter by values greater than the given value.'),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to the given value.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description('Filter by values less than the given value.'),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description('Filter by values less than or equal to the given value.'),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Filter to apply on array properties to find overlapping values.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('Filter by whether a value exists or not.'),
                        ),
                      }),
                    ),
                    v.description("The variant's updated at."),
                  ),
                  deleted_at: v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.object({})),
                          ),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $eq: v.union([
                          v.pipe(v.string(), v.description('Filter by exact value.')),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description('Filter by exact value.'),
                          ),
                        ]),
                        $ne: v.pipe(
                          v.string(),
                          v.description('Filter by not equal to the given value.'),
                        ),
                        $in: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('Filter by values included in the given array.'),
                        ),
                        $nin: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description('Filter by values not included in the given array.'),
                        ),
                        $not: v.union([
                          v.pipe(
                            v.string(),
                            v.description('Filter by not equal to the given value.'),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                        ]),
                        $gt: v.pipe(
                          v.string(),
                          v.description('Filter by values greater than the given value.'),
                        ),
                        $gte: v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values greater than or equal to the given value.',
                          ),
                        ),
                        $lt: v.pipe(
                          v.string(),
                          v.description('Filter by values less than the given value.'),
                        ),
                        $lte: v.pipe(
                          v.string(),
                          v.description('Filter by values less than or equal to the given value.'),
                        ),
                        $like: v.pipe(
                          v.string(),
                          v.description('Apply a `like` filter. Useful for strings only.'),
                        ),
                        $re: v.pipe(
                          v.string(),
                          v.description('Apply a regex filter. Useful for strings only.'),
                        ),
                        $ilike: v.pipe(
                          v.string(),
                          v.description(
                            'Apply a case-insensitive `like` filter. Useful for strings only.',
                          ),
                        ),
                        $fulltext: v.pipe(
                          v.string(),
                          v.description('Filter to apply on full-text properties.'),
                        ),
                        $overlap: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Filter to apply on array properties to find overlapping values.',
                          ),
                        ),
                        $contains: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $contained: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            'Filter to apply on array properties to find contained values.',
                          ),
                        ),
                        $exists: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description('Filter by whether a value exists or not.'),
                        ),
                      }),
                    ),
                    v.description("The variant's deleted at."),
                  ),
                  limit: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                    ),
                    v.description('Limit the number of items returned in the list.'),
                    v.metadata({ externalDocs: { url: '#pagination' } }),
                  ),
                  offset: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                    ),
                    v.description('The number of items to skip when retrieving a list.'),
                    v.metadata({ externalDocs: { url: '#pagination' } }),
                  ),
                  order: v.pipe(
                    v.string(),
                    v.description(
                      'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
                    ),
                    v.metadata({ externalDocs: { url: '#pagination' } }),
                  ),
                  with_deleted: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description("The variant's with deleted."),
                  ),
                  fields: v.pipe(
                    v.string(),
                    v.description(
                      'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
                    ),
                    v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
                  ),
                  $and: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.object({})),
                    ),
                    v.description(
                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    ),
                  ),
                  $or: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.object({})),
                    ),
                    v.description(
                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    ),
                  ),
                }),
              ),
              v.description("The product's variants."),
            ),
            v.pipe(
              v.partial(
                v.object({
                  sku: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's sku.")),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.description("A variant's sku."))),
                      ),
                      v.description("Filter by the variant's skus."),
                    ),
                  ]),
                  ean: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's ean.")),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.description("A variant's ean."))),
                      ),
                      v.description("Filter by the variant's eans."),
                    ),
                  ]),
                  upc: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's upc.")),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.description("A variant's upc."))),
                      ),
                      v.description("Filter by the variant's upcs."),
                    ),
                  ]),
                  barcode: v.union([
                    v.pipe(v.string(), v.description("Filter by the variant's barcode.")),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.description("A variant's barcode."))),
                      ),
                      v.description("Filter by the variant's barcodes."),
                    ),
                  ]),
                }),
              ),
              v.description('Filter the products by their variants.'),
            ),
          ]),
          country_code: v.pipe(v.string(), v.description("The product's country code.")),
          cart_id: v.pipe(v.string(), v.description("The product's cart id.")),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          external_id: v.union([
            v.pipe(v.string(), v.description("Filter by a product's external ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('The external ID.'))),
              ),
              v.description('Filter by external IDs.'),
            ),
          ]),
          option_value_id: v.union([
            v.pipe(
              v.string(),
              v.description(
                'Filter by a product option value ID to retrieve products that have variants with that option value.',
              ),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('The product option value ID.'))),
              ),
              v.description(
                'Filter by product option value IDs to retrieve products that have variants with those option values.',
              ),
            ),
          ]),
          option_id: v.union([
            v.pipe(
              v.string(),
              v.description(
                'Filter by a product option ID to retrieve products that have variants with that option.',
              ),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('The product option ID.'))),
              ),
              v.description(
                'Filter by product option IDs to retrieve products that have variants with those options.',
              ),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          region_id: v.pipe(
            v.string(),
            v.description(
              "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
            ),
            v.metadata({
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
                description: "Storefront guide: How to show product variants' prices with taxes.",
              },
            }),
          ),
          country_code: v.pipe(
            v.string(),
            v.description(
              "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
            ),
          ),
          province: v.pipe(
            v.string(),
            v.description(
              'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
            ),
            v.metadata({
              examples: ['us-ca'],
              externalDocs: {
                url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
                description: 'Learn more about ISO 3166-2',
              },
            }),
          ),
          cart_id: v.pipe(
            v.string(),
            v.description(
              "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
            ),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          q: v.pipe(
            v.string(),
            v.description("Search term to filter the region's searchable properties."),
          ),
          id: v.union([
            v.pipe(v.string(), v.description("Filter by a region's ID.")),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A region's ID."))),
              ),
              v.description('Filter by region IDs.'),
            ),
          ]),
          name: v.union([
            v.pipe(v.string(), v.description('Filter by a region name.')),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description("A region's name."))),
              ),
              v.description('Filter by region names.'),
            ),
          ]),
          currency_code: v.union([
            v.pipe(
              v.string(),
              v.description('Filter by a currency code to retrieve regions that use that code.'),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.description('A currency code.'))),
              ),
              v.description(
                'Filter by currency codes to retrieve regions that use one of these codes.',
              ),
            ),
          ]),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/returns',
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreCreateReturnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store/publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.union([
        v.pipe(
          v.object({
            queries: v.pipe(
              v.array(
                v.intersect([
                  v.pipe(
                    v.object({
                      entity: v.pipe(
                        v.string(),
                        v.description(
                          'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                        ),
                      ),
                      fields: v.optional(
                        v.pipe(
                          v.array(v.pipe(v.string(), v.description("A field's dotted path."))),
                          v.description(
                            'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                          ),
                        ),
                      ),
                      filters: v.optional(
                        v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                $and: v.pipe(
                                  v.array(v.object({})),
                                  v.description(
                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  ),
                                ),
                                $or: v.pipe(
                                  v.array(v.object({})),
                                  v.description(
                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  ),
                                ),
                                $not: v.intersect([
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        $and: v.pipe(
                                          v.array(v.object({})),
                                          v.description(
                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                          ),
                                        ),
                                        $or: v.pipe(
                                          v.array(v.object({})),
                                          v.description(
                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                          ),
                                        ),
                                        $not: v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                $and: v.pipe(
                                                  v.array(v.object({})),
                                                  v.description(
                                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                  ),
                                                ),
                                                $or: v.pipe(
                                                  v.array(v.object({})),
                                                  v.description(
                                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                  ),
                                                ),
                                                $not: v.intersect([
                                                  v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        $and: v.pipe(
                                                          v.array(v.object({})),
                                                          v.description(
                                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                          ),
                                                        ),
                                                        $or: v.pipe(
                                                          v.array(v.object({})),
                                                          v.description(
                                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                          ),
                                                        ),
                                                        $not: v.intersect([
                                                          v.pipe(
                                                            v.object({}),
                                                            v.description(
                                                              'Filter by values not matching the conditions in this parameter.',
                                                            ),
                                                          ),
                                                          v.pipe(
                                                            v.object({}),
                                                            v.description(
                                                              'Filter by values not matching the conditions in this parameter.',
                                                            ),
                                                          ),
                                                        ]),
                                                        q: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'The free-text query to match the documents against.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Filter by values not matching the conditions in this parameter.',
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.object({}),
                                                    v.description(
                                                      'Filter by values not matching the conditions in this parameter.',
                                                    ),
                                                  ),
                                                ]),
                                                q: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    'The free-text query to match the documents against.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'Filter by values not matching the conditions in this parameter.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.object({}),
                                            v.description(
                                              'Filter by values not matching the conditions in this parameter.',
                                            ),
                                          ),
                                        ]),
                                        q: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The free-text query to match the documents against.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Filter by values not matching the conditions in this parameter.',
                                    ),
                                  ),
                                  v.pipe(
                                    v.object({}),
                                    v.description(
                                      'Filter by values not matching the conditions in this parameter.',
                                    ),
                                  ),
                                ]),
                                q: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The free-text query to match the documents against.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'The filters to apply, including the free-text query as `q`.',
                            ),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'The filters to apply, including the free-text query as `q`.',
                            ),
                          ),
                        ]),
                      ),
                      pagination: v.optional(SearchPaginationSchema),
                    }),
                    v.description(
                      "A single query to run against one of the store's search indexes.",
                    ),
                  ),
                  v.pipe(
                    v.partial(v.object({ search_options: SearchOptionsSchema })),
                    v.description(
                      'The options changing how the query is matched, scored, and aggregated.',
                    ),
                  ),
                ]),
              ),
              v.description('The queries to run, in the order their results are returned in.'),
            ),
          }),
          v.description('A batch of queries to run in one round-trip to the search engine.'),
        ),
        v.intersect([
          v.pipe(
            v.object({
              entity: v.pipe(
                v.string(),
                v.description(
                  'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                ),
              ),
              fields: v.optional(
                v.pipe(
                  v.array(v.pipe(v.string(), v.description("A field's dotted path."))),
                  v.description(
                    'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                  ),
                ),
              ),
              filters: v.optional(
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        $and: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $or: v.pipe(
                          v.array(v.object({})),
                          v.description(
                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          ),
                        ),
                        $not: v.intersect([
                          v.pipe(
                            v.partial(
                              v.object({
                                $and: v.pipe(
                                  v.array(v.object({})),
                                  v.description(
                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  ),
                                ),
                                $or: v.pipe(
                                  v.array(v.object({})),
                                  v.description(
                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  ),
                                ),
                                $not: v.intersect([
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        $and: v.pipe(
                                          v.array(v.object({})),
                                          v.description(
                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                          ),
                                        ),
                                        $or: v.pipe(
                                          v.array(v.object({})),
                                          v.description(
                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                          ),
                                        ),
                                        $not: v.intersect([
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                $and: v.pipe(
                                                  v.array(v.object({})),
                                                  v.description(
                                                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                  ),
                                                ),
                                                $or: v.pipe(
                                                  v.array(v.object({})),
                                                  v.description(
                                                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                  ),
                                                ),
                                                $not: v.intersect([
                                                  v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        $and: v.pipe(
                                                          v.array(v.object({})),
                                                          v.description(
                                                            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                          ),
                                                        ),
                                                        $or: v.pipe(
                                                          v.array(v.object({})),
                                                          v.description(
                                                            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                          ),
                                                        ),
                                                        $not: v.intersect([
                                                          v.pipe(
                                                            v.object({}),
                                                            v.description(
                                                              'Filter by values not matching the conditions in this parameter.',
                                                            ),
                                                          ),
                                                          v.pipe(
                                                            v.object({}),
                                                            v.description(
                                                              'Filter by values not matching the conditions in this parameter.',
                                                            ),
                                                          ),
                                                        ]),
                                                        q: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'The free-text query to match the documents against.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Filter by values not matching the conditions in this parameter.',
                                                    ),
                                                  ),
                                                  v.pipe(
                                                    v.object({}),
                                                    v.description(
                                                      'Filter by values not matching the conditions in this parameter.',
                                                    ),
                                                  ),
                                                ]),
                                                q: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    'The free-text query to match the documents against.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'Filter by values not matching the conditions in this parameter.',
                                            ),
                                          ),
                                          v.pipe(
                                            v.object({}),
                                            v.description(
                                              'Filter by values not matching the conditions in this parameter.',
                                            ),
                                          ),
                                        ]),
                                        q: v.pipe(
                                          v.string(),
                                          v.description(
                                            'The free-text query to match the documents against.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Filter by values not matching the conditions in this parameter.',
                                    ),
                                  ),
                                  v.pipe(
                                    v.object({}),
                                    v.description(
                                      'Filter by values not matching the conditions in this parameter.',
                                    ),
                                  ),
                                ]),
                                q: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The free-text query to match the documents against.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                          v.pipe(
                            v.object({}),
                            v.description(
                              'Filter by values not matching the conditions in this parameter.',
                            ),
                          ),
                        ]),
                        q: v.pipe(
                          v.string(),
                          v.description('The free-text query to match the documents against.'),
                        ),
                      }),
                    ),
                    v.description('The filters to apply, including the free-text query as `q`.'),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description('The filters to apply, including the free-text query as `q`.'),
                  ),
                ]),
              ),
              pagination: v.optional(SearchPaginationSchema),
            }),
            v.description("A single query to run against one of the store's search indexes."),
          ),
          v.pipe(
            v.partial(v.object({ search_options: SearchOptionsSchema })),
            v.description('The options changing how the query is matched, scored, and aggregated.'),
          ),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/shipping-options',
    sValidator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
          ),
        ),
        cart_id: v.pipe(
          v.string(),
          v.description('The ID of the cart to retrieve its shipping options.'),
        ),
        $and: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
        ),
        $or: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
        ),
        is_return: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether the shipping option can be used for returns.'),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/shipping-options/:id/calculate',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          cart_id: v.pipe(
            v.string(),
            v.description('The ID of the cart the shipping option is used in.'),
          ),
          data: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                "Custom data that's useful for the fulfillment provider to calculate the price.",
              ),
              v.metadata({
                externalDocs: {
                  url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
                },
              }),
            ),
          ),
        }),
        v.description("The calculation's details."),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts',
    sValidator(
      'query',
      v.partial(
        v.object({
          currency_code: v.pipe(
            v.string(),
            v.description("Filter by the store credit account's currency code."),
            v.metadata({ examples: ['usd'] }),
          ),
          created_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    ),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.string(), v.description('Filter by values not in this array.')),
                    ),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values not matching the conditions in this parameter.',
                          ),
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a store credit account's creation date."),
          ),
          updated_at: v.pipe(
            v.partial(
              v.object({
                $and: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $or: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.object({})),
                  ),
                  v.description(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                ),
                $eq: v.union([
                  v.pipe(v.string(), v.description('Filter by an exact match.')),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.description('Filter by an exact match.'))),
                    ),
                    v.description('Filter by an exact match.'),
                  ),
                ]),
                $ne: v.pipe(
                  v.string(),
                  v.description('Filter by values not equal to this parameter.'),
                ),
                $in: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.description('Filter by values in this array.'))),
                  ),
                  v.description('Filter by values in this array.'),
                ),
                $nin: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(v.string(), v.description('Filter by values not in this array.')),
                    ),
                  ),
                  v.description('Filter by values not in this array.'),
                ),
                $not: v.union([
                  v.pipe(
                    v.string(),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.object({}),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Filter by values not matching the conditions in this parameter.',
                          ),
                        ),
                      ),
                    ),
                    v.description(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ),
                ]),
                $gt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $gte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lt: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $lte: v.pipe(
                  v.string(),
                  v.description(
                    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                  ),
                ),
                $like: v.pipe(
                  v.string(),
                  v.description('Apply a `like` filter. Useful for strings only.'),
                ),
                $re: v.pipe(
                  v.string(),
                  v.description('Apply a regex filter. Useful for strings only.'),
                ),
                $ilike: v.pipe(
                  v.string(),
                  v.description('Apply a case-insensitive `like` filter. Useful for strings only.'),
                ),
                $fulltext: v.pipe(
                  v.string(),
                  v.description('Filter to apply on full-text properties.'),
                ),
                $overlap: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that have overlapping values with this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that have overlapping values with this parameter.'),
                ),
                $contains: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Filter arrays that contain some of the values of this parameter.',
                        ),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain some of the values of this parameter.'),
                ),
                $contained: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Filter arrays that contain all values of this parameter.'),
                      ),
                    ),
                  ),
                  v.description('Filter arrays that contain all values of this parameter.'),
                ),
                $exists: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Filter by whether a value for this parameter exists (not `null`).',
                  ),
                ),
              }),
            ),
            v.description("Filter by a store credit account's update date."),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Limit the number of items returned in the list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The number of items to skip when retrieving a list.'),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          order: v.pipe(
            v.string(),
            v.description(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            v.metadata({ externalDocs: { url: '#pagination' } }),
          ),
          fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            v.metadata({ externalDocs: { url: '#select-fields-and-relations' } }),
          ),
          $and: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          $or: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.object({})),
            ),
            v.description(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          ),
          locale: v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
          with_deleted: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to include deleted records in the result.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/store-credit-accounts/claim',
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    sValidator('json', StoreClaimStoreCreditAccountParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.metadata({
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
    sValidator(
      'header',
      v.object({
        'x-publishable-api-key': v.pipe(
          v.string(),
          v.metadata({
            externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
          }),
        ),
        'x-medusa-locale': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ['en-US'],
              externalDocs: {
                url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
                description: 'Learn more in the Serve Translations in Storefront guide.',
              },
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
