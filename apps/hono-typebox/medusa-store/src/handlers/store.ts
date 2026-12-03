import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/carts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/complete',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/customer',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/gift-cards',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreAddGiftCardToCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/gift-cards',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreRemoveGiftCardFromCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/line-items/:line_id',
    tbValidator('param', Type.Object({ id: Type.String(), line_id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/line-items/:line_id',
    tbValidator('param', Type.Object({ id: Type.String(), line_id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/promotions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreCartAddPromotionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/carts/:id/promotions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreCartRemovePromotionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/shipping-methods',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/store-credits',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreAddStoreCreditsToCartSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/carts/:id/taxes',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/collections/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/currencies/:code',
    tbValidator('param', Type.Object({ code: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreCreateCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreUpdateCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreCreateCustomerAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/customers/me/addresses/:address_id',
    tbValidator('param', Type.Object({ address_id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/customers/me/addresses/:address_id',
    tbValidator('param', Type.Object({ address_id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreUpdateCustomerAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/store/customers/me/addresses/:address_id',
    tbValidator('param', Type.Object({ address_id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/gift-cards/:idOrCode',
    tbValidator('param', Type.Object({ idOrCode: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/locales',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/orders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/accept',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreAcceptOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/cancel',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/decline',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreDeclineOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/orders/:id/transfer/request',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreRequestOrderTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreCreatePaymentCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreInitializePaymentSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/payment-collections/:id/payment-sessions/:session_id',
    tbValidator('param', Type.Object({ id: Type.String(), session_id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreUpdatePaymentSessionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/payment-providers',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories',
    tbValidator(
      'query',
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
          Type.String({ description: "Search term to filter the product category's properties." }),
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
            Type.String({ description: 'The ID of a category to retrieve its child categories.' }),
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-categories/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options',
    tbValidator(
      'query',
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
                    description: 'Filter by values not matching the conditions in this parameter.',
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
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                  {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  },
                ),
              ),
              $contains: Type.Optional(
                Type.Array(
                  Type.String({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                  {
                    description: 'Filter arrays that contain some of the values of this parameter.',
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
                    description: 'Filter by values not matching the conditions in this parameter.',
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
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                  {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  },
                ),
              ),
              $contains: Type.Optional(
                Type.Array(
                  Type.String({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                  {
                    description: 'Filter arrays that contain some of the values of this parameter.',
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
                    description: 'Filter by values not matching the conditions in this parameter.',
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
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                  {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  },
                ),
              ),
              $contains: Type.Optional(
                Type.Array(
                  Type.String({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                  {
                    description: 'Filter arrays that contain some of the values of this parameter.',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-options/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-tags/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-types/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/product-variants',
    tbValidator(
      'query',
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
                    description: 'Filter by values not matching the conditions in this parameter.',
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
                    description: 'Filter by values not matching the conditions in this parameter.',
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
                    description: 'Filter by values not matching the conditions in this parameter.',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/products/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions',
    tbValidator(
      'query',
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
          Type.String({ description: "Search term to filter the region's searchable properties." }),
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/regions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/return-reasons/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/returns',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreCreateReturnSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/search',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
                                description: 'The free-text query to match the documents against.',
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
                    description: "A single query to run against one of the store's search indexes.",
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
                    { description: 'The filters to apply, including the free-text query as `q`.' },
                  ),
                  Type.Object(
                    {},
                    { description: 'The filters to apply, including the free-text query as `q`.' },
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
              description: 'The options changing how the query is matched, scored, and aggregated.',
            },
          ),
        ]),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/shipping-options',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/shipping-options/:id/calculate',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts',
    tbValidator(
      'query',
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
                    description: 'Filter by values not matching the conditions in this parameter.',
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
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                  {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  },
                ),
              ),
              $contains: Type.Optional(
                Type.Array(
                  Type.String({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                  {
                    description: 'Filter arrays that contain some of the values of this parameter.',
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
                    description: 'Filter by values not matching the conditions in this parameter.',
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
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  }),
                  {
                    description: 'Filter arrays that have overlapping values with this parameter.',
                  },
                ),
              ),
              $contains: Type.Optional(
                Type.Array(
                  Type.String({
                    description: 'Filter arrays that contain some of the values of this parameter.',
                  }),
                  {
                    description: 'Filter arrays that contain some of the values of this parameter.',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/store/store-credit-accounts/claim',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    tbValidator('json', StoreClaimStoreCreditAccountParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/store/store-credit-accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
