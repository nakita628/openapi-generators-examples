import { t, type UnwrapSchema } from 'elysia'
import {
  SearchOptionsSchema,
  SearchPaginationSchema,
  SearchResultMetadataSchema,
  StoreAddCartShippingMethodsBaseSchema,
  StoreCartSchema,
  StoreCollectionSchema,
  StoreCreateCartSchema,
  StoreCustomerSchema,
  StoreOrderSchema,
  StorePaymentProviderSchema,
  StoreProductOptionSchema,
  StoreProductVariantSchema,
  StoreRegionSchema,
  StoreReturnReasonSchema,
  UpdateCartDataSchema,
} from '../../components/schemas'

export const StoreModel = {
  PostCartsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsBody: t.Intersect(
    [
      StoreCreateCartSchema,
      t.Object(
        {
          additional_data: t.Optional(
            t.Object(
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
  GetCartsIdParams: t.Object({ id: t.String() }),
  GetCartsIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCartsIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdParams: t.Object({ id: t.String() }),
  PostCartsIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdBody: t.Intersect(
    [
      UpdateCartDataSchema,
      t.Object(
        {
          additional_data: t.Optional(
            t.Object(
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
  PostCartsIdResponse200: t.Object(
    { cart: StoreCartSchema },
    { description: "The updated cart's details." },
  ),
  PostCartsIdCompleteParams: t.Object({ id: t.String() }),
  PostCartsIdCompleteQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdCompleteHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdCompleteResponse200: t.Union([
    t.Object(
      {
        type: t.String({
          title: 'type',
          description:
            'The type of the returned object. In this case, the order is returned because the cart was completed successfully.',
          default: 'order',
        }),
        order: StoreOrderSchema,
      },
      { description: "The created order's details." },
    ),
    t.Object(
      {
        type: t.String({
          title: 'type',
          description:
            'The type of the returned object. In this case, the cart is returned because an error has occurred.',
          default: 'cart',
        }),
        cart: StoreCartSchema,
        error: t.Object(
          {
            message: t.String({ title: 'message', description: "The error's message." }),
            name: t.String({ title: 'name', description: "The error's name." }),
            type: t.String({
              title: 'type',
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
  PostCartsIdCustomerParams: t.Object({ id: t.String() }),
  PostCartsIdCustomerQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdCustomerHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdCustomerBody: t.Object(
    {
      additional_data: t.Optional(
        t.Object(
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
  PostCartsIdGiftCardsParams: t.Object({ id: t.String() }),
  PostCartsIdGiftCardsQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdGiftCardsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCartsIdGiftCardsParams: t.Object({ id: t.String() }),
  DeleteCartsIdGiftCardsQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCartsIdGiftCardsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdLineItemsParams: t.Object({ id: t.String() }),
  PostCartsIdLineItemsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdLineItemsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdLineItemsBody: t.Intersect(
    [
      t.Object(
        {
          variant_id: t.String({
            title: 'variant_id',
            description: 'The ID of the product variant to add as a line item.',
          }),
          quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
          metadata: t.Optional(
            t.Object({}, { description: "The item's metadata, can hold custom key-value pairs." }),
          ),
        },
        { description: 'The details of the line item to add.' },
      ),
      t.Object(
        {
          additional_data: t.Optional(
            t.Object(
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
  PostCartsIdLineItemsLine_idParams: t.Object({ id: t.String(), line_id: t.String() }),
  PostCartsIdLineItemsLine_idQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdLineItemsLine_idHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdLineItemsLine_idBody: t.Intersect(
    [
      t.Object(
        {
          quantity: t.Number({ title: 'quantity', description: "The item's quantity." }),
          metadata: t.Optional(
            t.Object({}, { description: "The item's metadata, can hold custom key-value pairs." }),
          ),
        },
        { description: 'The details to update in the line item.' },
      ),
      t.Object(
        {
          additional_data: t.Optional(
            t.Object(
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
  DeleteCartsIdLineItemsLine_idParams: t.Object({ id: t.String(), line_id: t.String() }),
  DeleteCartsIdLineItemsLine_idQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCartsIdLineItemsLine_idHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCartsIdLineItemsLine_idResponse200: t.Intersect(
    [
      t.Object(
        {
          id: t.String({ title: 'id', description: 'The ID of the deleted line item.' }),
          object: t.String({
            title: 'object',
            description: 'The name of the deleted object.',
            default: 'line-item',
          }),
          deleted: t.Boolean({ title: 'deleted', description: 'Whether the item was deleted.' }),
        },
        { description: "The deletion's details." },
      ),
      t.Object({ parent: t.Optional(StoreCartSchema) }, { description: "The deletion's details." }),
    ],
    { description: "The deletion's details." },
  ),
  PostCartsIdPromotionsParams: t.Object({ id: t.String() }),
  PostCartsIdPromotionsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdPromotionsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCartsIdPromotionsParams: t.Object({ id: t.String() }),
  DeleteCartsIdPromotionsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCartsIdPromotionsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCartsIdPromotionsResponse200: t.Object(
    { cart: StoreCartSchema },
    { description: "The cart's details." },
  ),
  PostCartsIdShippingMethodsParams: t.Object({ id: t.String() }),
  PostCartsIdShippingMethodsQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
  }),
  PostCartsIdShippingMethodsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdShippingMethodsBody: t.Union(
    [
      t.Intersect([
        StoreAddCartShippingMethodsBaseSchema,
        t.Object(
          {
            additional_data: t.Optional(
              t.Object(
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
      t.Intersect([
        t.Array(StoreAddCartShippingMethodsBaseSchema, {
          description: 'An array of shipping methods to add to the cart.',
        }),
        t.Object(
          {
            additional_data: t.Optional(
              t.Object(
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
  PostCartsIdStoreCreditsParams: t.Object({ id: t.String() }),
  PostCartsIdStoreCreditsQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdStoreCreditsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCartsIdTaxesParams: t.Object({ id: t.String() }),
  PostCartsIdTaxesQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
  }),
  PostCartsIdTaxesHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCollectionsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    title: t.Optional(
      t.Union([
        t.String({ title: 'title', description: "Filter by a collection's title." }),
        t.Array(t.String({ title: 'title', description: 'A title.' }), {
          description: 'Filter by collection titles.',
        }),
      ]),
    ),
    created_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'created_at', description: "Filter by the collection's creation date." },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'updated_at', description: "Filter by the collection's update date." },
      ),
    ),
    handle: t.Optional(
      t.Union([
        t.String({ title: 'handle', description: "Filter by a collection's handle." }),
        t.Array(t.String({ title: 'handle', description: 'A handle.' }), {
          description: 'Filter by collection handles.',
        }),
      ]),
    ),
    q: t.Optional(
      t.String({
        title: 'q',
        description: "Search term to filter the collection's searchable properties.",
      }),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: "Filter by a collection's ID." }),
        t.Array(t.String({ title: 'id', description: "The collection's ID." }), {
          description: 'Filter by collection IDs.',
        }),
      ]),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({ title: 'external_id', description: "Filter by a collection's external id." }),
        t.Array(t.String({ title: 'external_id', description: "A collection's external id." }), {
          description: 'Filter by collection external ids.',
        }),
      ]),
    ),
  }),
  GetCollectionsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCollectionsResponse200: t.Intersect([
    t.Object(
      {
        limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
        offset: t.Number({
          title: 'offset',
          description: 'The number of items skipped before retrieving the returned items.',
        }),
        count: t.Number({ title: 'count', description: 'The total number of items.' }),
      },
      { description: 'The paginated list of collections.' },
    ),
    t.Object(
      {
        collections: t.Array(StoreCollectionSchema, {
          description: "The collection's collections.",
        }),
      },
      { description: 'The paginated list of collections.' },
    ),
  ]),
  GetCollectionsIdParams: t.Object({ id: t.String() }),
  GetCollectionsIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCollectionsIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCurrenciesQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    q: t.Optional(
      t.String({
        title: 'q',
        description: "Search term to filter the currency's searchable properties.",
      }),
    ),
    code: t.Optional(
      t.Union([
        t.String({ title: 'code', description: 'Filter by a currency code.' }),
        t.Array(t.String({ title: 'code', description: 'A currency code.' }), {
          description: 'Filter by currency codes.',
        }),
      ]),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCurrenciesHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCurrenciesCodeParams: t.Object({ code: t.String() }),
  GetCurrenciesCodeQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCurrenciesCodeHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCustomersQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCustomersHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCustomersMeQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCustomersMeHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCustomersMeQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCustomersMeHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCustomersMeAddressesQuery: t.Object({
    city: t.Optional(
      t.Union([
        t.String({ title: 'city', description: 'Filter by a city.' }),
        t.Array(t.String({ title: 'city', description: 'A city.' }), {
          description: 'Filter by cities.',
        }),
      ]),
    ),
    postal_code: t.Optional(
      t.Union([
        t.String({ title: 'postal_code', description: 'Filter by a postal code.' }),
        t.Array(t.String({ title: 'postal_code', description: 'A postal code.' }), {
          description: 'Filter by postal codes.',
        }),
      ]),
    ),
    country_code: t.Optional(
      t.Union([
        t.String({ title: 'country_code', description: 'Filter by a country code.' }),
        t.Array(t.String({ title: 'country_code', description: 'A country code.' }), {
          description: 'Filter by country codes.',
        }),
      ]),
    ),
    q: t.Optional(
      t.String({
        title: 'q',
        description: "Search term to filter the address's searchable properties.",
      }),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    order: t.Optional(
      t.String({
        externalDocs: { url: '#pagination' },
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    with_deleted: t.Optional(
      t.Boolean({ title: 'with_deleted', description: "The customer's with deleted." }),
    ),
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
  }),
  GetCustomersMeAddressesHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCustomersMeAddressesQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCustomersMeAddressesHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCustomersMeAddressesAddress_idParams: t.Object({ address_id: t.String() }),
  GetCustomersMeAddressesAddress_idQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetCustomersMeAddressesAddress_idHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCustomersMeAddressesAddress_idParams: t.Object({ address_id: t.String() }),
  PostCustomersMeAddressesAddress_idQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostCustomersMeAddressesAddress_idHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCustomersMeAddressesAddress_idParams: t.Object({ address_id: t.String() }),
  DeleteCustomersMeAddressesAddress_idQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCustomersMeAddressesAddress_idHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  DeleteCustomersMeAddressesAddress_idResponse200: t.Intersect(
    [
      t.Object(
        {
          id: t.String({ title: 'id', description: "The address's ID." }),
          object: t.String({
            title: 'object',
            description: 'The name of the deleted object.',
            default: 'address',
          }),
          deleted: t.Boolean({ title: 'deleted', description: 'Whether the address was deleted.' }),
        },
        { description: "The deletion's details." },
      ),
      t.Object(
        { parent: t.Optional(StoreCustomerSchema) },
        { description: "The deletion's details." },
      ),
    ],
    { description: "The deletion's details." },
  ),
  GetGiftCardsIdorcodeParams: t.Object({ idOrCode: t.String() }),
  GetGiftCardsIdorcodeQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetGiftCardsIdorcodeHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetLocalesQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetLocalesHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetOrdersQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: 'Filter by an order ID.' }),
        t.Array(t.String({ title: 'id', description: 'An order ID.' }), {
          description: 'Filter by order IDs.',
        }),
      ]),
    ),
    $and: t.Optional(t.Array(t.Object({}), { title: '$and', description: "The order's $and." })),
    $or: t.Optional(t.Array(t.Object({}), { title: '$or', description: "The order's $or." })),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['canceled', 'requires_action', 'pending', 'completed', 'draft', 'archived'], {
          title: 'status',
          description: "The order's status.",
          default: undefined,
        }),
        t.Array(
          t.UnionEnum(
            ['canceled', 'requires_action', 'pending', 'completed', 'draft', 'archived'],
            { description: "The status's details.", default: undefined },
          ),
          { description: "The order's status." },
        ),
      ]),
    ),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetOrdersHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetOrdersResponse200: t.Intersect([
    t.Object(
      {
        limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
        offset: t.Number({
          title: 'offset',
          description: 'The number of items skipped before retrieving the returned items.',
        }),
        count: t.Number({ title: 'count', description: 'The total number of items.' }),
      },
      { description: 'The paginated list of orders.' },
    ),
    t.Object(
      { orders: t.Array(StoreOrderSchema, { description: "The order's orders." }) },
      { description: 'The paginated list of orders.' },
    ),
  ]),
  GetOrdersIdParams: t.Object({ id: t.String() }),
  GetOrdersIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetOrdersIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostOrdersIdTransferAcceptParams: t.Object({ id: t.String() }),
  PostOrdersIdTransferAcceptQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostOrdersIdTransferAcceptHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostOrdersIdTransferCancelParams: t.Object({ id: t.String() }),
  PostOrdersIdTransferCancelQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostOrdersIdTransferCancelHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostOrdersIdTransferDeclineParams: t.Object({ id: t.String() }),
  PostOrdersIdTransferDeclineQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostOrdersIdTransferDeclineHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostOrdersIdTransferRequestParams: t.Object({ id: t.String() }),
  PostOrdersIdTransferRequestQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostOrdersIdTransferRequestHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostPaymentCollectionsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostPaymentCollectionsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostPaymentCollectionsIdPaymentSessionsParams: t.Object({ id: t.String() }),
  PostPaymentCollectionsIdPaymentSessionsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostPaymentCollectionsIdPaymentSessionsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostPaymentCollectionsIdPaymentSessionsSession_idParams: t.Object({
    id: t.String(),
    session_id: t.String(),
  }),
  PostPaymentCollectionsIdPaymentSessionsSession_idQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
  }),
  PostPaymentCollectionsIdPaymentSessionsSession_idHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store/publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetPaymentProvidersQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    region_id: t.String({ title: 'region_id', description: 'Filter by a region ID.' }),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetPaymentProvidersHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetPaymentProvidersResponse200: t.Intersect([
    t.Object(
      {
        limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
        offset: t.Number({
          title: 'offset',
          description: 'The number of items skipped before retrieving the returned items.',
        }),
        count: t.Number({ title: 'count', description: 'The total number of items.' }),
      },
      { description: 'The list of payment providers.' },
    ),
    t.Object(
      {
        payment_providers: t.Array(StorePaymentProviderSchema, {
          description: 'The list of payment providers.',
        }),
      },
      { description: 'The list of payment providers.' },
    ),
  ]),
  GetProductCategoriesQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    q: t.Optional(
      t.String({
        title: 'q',
        description: "Search term to filter the product category's properties.",
      }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: "Filter by a product category's ID." }),
        t.Array(t.String({ title: 'id', description: 'A product category ID.' }), {
          description: 'Filter by product category IDs.',
        }),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          title: 'description',
          description:
            'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
        }),
        t.Array(t.String({ title: 'description', description: 'A description.' }), {
          description:
            'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
        }),
      ]),
    ),
    handle: t.Optional(
      t.Union([
        t.String({ title: 'handle', description: "Filter by a category's handle." }),
        t.Array(t.String({ title: 'handle', description: 'A handle.' }), {
          description: 'Filter by category handles.',
        }),
      ]),
    ),
    parent_category_id: t.Optional(
      t.Union([
        t.String({
          title: 'parent_category_id',
          description: 'The ID of a category to retrieve its child categories.',
        }),
        t.Array(
          t.String({ title: 'parent_category_id', description: "A product category's ID." }),
          { description: 'The ID of categories to retrieve their child categories.' },
        ),
      ]),
    ),
    include_ancestors_tree: t.Optional(
      t.Boolean({
        title: 'include_ancestors_tree',
        description:
          "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
      }),
    ),
    include_descendants_tree: t.Optional(
      t.Boolean({
        title: 'include_descendants_tree',
        description:
          'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
      }),
    ),
    created_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'created_at', description: "Filter by the category's creation date." },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'updated_at', description: "Filter by the category's update date." },
      ),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), { title: '$or', description: "The product category's $or." }),
    ),
    name: t.Optional(
      t.Union([
        t.String({ title: 'name', description: 'Filter by a product category name.' }),
        t.Array(t.String({ title: 'name', description: 'A product category name.' }), {
          description: 'Filter by product category names.',
        }),
      ]),
    ),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({
          title: 'external_id',
          description: "Filter by a product category's external id.",
        }),
        t.Array(
          t.String({ title: 'external_id', description: "A product category's external id." }),
          { description: 'Filter by product category external ids.' },
        ),
      ]),
    ),
  }),
  GetProductCategoriesHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductCategoriesIdParams: t.Object({ id: t.String() }),
  GetProductCategoriesIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    include_ancestors_tree: t.Optional(
      t.Boolean({
        title: 'include_ancestors_tree',
        description:
          "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
      }),
    ),
    include_descendants_tree: t.Optional(
      t.Boolean({
        title: 'include_descendants_tree',
        description:
          'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductCategoriesIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductOptionsQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    q: t.Optional(
      t.String({
        title: 'q',
        description: "A search term to filter the product option's searchable fields.",
      }),
    ),
    title: t.Optional(
      t.Union([
        t.String({ title: 'title', description: "Filter by the product option's title." }),
        t.Array(t.String({ title: 'title', description: 'A product option title.' }), {
          description: 'Filter by multiple product option titles.',
        }),
      ]),
    ),
    is_exclusive: t.Optional(
      t.Boolean({
        title: 'is_exclusive',
        description: 'Filter by whether the product option is exclusive to a product or global.',
      }),
    ),
    created_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
                description: 'Filter by an exact match.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(
              t.String({ title: '$nin', description: 'Filter by values not in this array.' }),
              { description: 'Filter by values not in this array.' },
            ),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              t.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(
                t.String({
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(
              t.String({
                title: '$overlap',
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: t.Optional(
            t.Array(
              t.String({
                title: '$contains',
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: t.Optional(
            t.Array(
              t.String({
                title: '$contained',
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'created_at', description: "Filter by a product option's creation date." },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
                description: 'Filter by an exact match.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(
              t.String({ title: '$nin', description: 'Filter by values not in this array.' }),
              { description: 'Filter by values not in this array.' },
            ),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              t.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(
                t.String({
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(
              t.String({
                title: '$overlap',
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: t.Optional(
            t.Array(
              t.String({
                title: '$contains',
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: t.Optional(
            t.Array(
              t.String({
                title: '$contained',
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'updated_at', description: "Filter by a product option's update date." },
      ),
    ),
    deleted_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
                description: 'Filter by an exact match.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(
              t.String({ title: '$nin', description: 'Filter by values not in this array.' }),
              { description: 'Filter by values not in this array.' },
            ),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              t.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(
                t.String({
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(
              t.String({
                title: '$overlap',
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: t.Optional(
            t.Array(
              t.String({
                title: '$contains',
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: t.Optional(
            t.Array(
              t.String({
                title: '$contained',
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'deleted_at', description: "Filter by a product option's deletion date." },
      ),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    order: t.Optional(
      t.String({
        externalDocs: { url: '#pagination' },
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    with_deleted: t.Optional(
      t.Boolean({ title: 'with_deleted', description: "The product option's with deleted." }),
    ),
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: "Filter by a product option's ID." }),
        t.Array(t.String({ title: 'id', description: "The product option's ID." }), {
          description: 'Filter by product option IDs.',
        }),
      ]),
    ),
  }),
  GetProductOptionsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductOptionsResponse200: t.Intersect([
    t.Object(
      {
        limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
        offset: t.Number({
          title: 'offset',
          description: 'The number of items skipped before the returned items.',
        }),
        count: t.Number({ title: 'count', description: 'The total number of items.' }),
        estimate_count: t.Optional(
          t.Number({
            title: 'estimate_count',
            description:
              'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
          }),
        ),
      },
      { description: 'This list of product options.' },
    ),
    t.Object(
      {
        product_options: t.Array(StoreProductOptionSchema, {
          description: 'The list of product options.',
        }),
      },
      { description: 'This list of product options.' },
    ),
  ]),
  GetProductOptionsIdParams: t.Object({ id: t.String() }),
  GetProductOptionsIdQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
  }),
  GetProductOptionsIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductTagsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        externalDocs: { url: '#pagination' },
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    q: t.Optional(
      t.String({ title: 'q', description: "Query to search product tag's searchable fields." }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: "Filter by a product tag's ID." }),
        t.Array(t.String({ title: 'id', description: "A product tag's ID." }), {
          description: 'Filter by product tag IDs.',
        }),
      ]),
    ),
    value: t.Optional(
      t.Union([
        t.String({ title: 'value', description: "Filter by a product tag's value." }),
        t.Array(t.String({ title: 'value', description: "A product tag's value." }), {
          description: 'Filter by product tag values.',
        }),
      ]),
    ),
    created_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'created_at', description: "Filter by the tag's creation date." },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'updated_at', description: "Filter by the tag's update date." },
      ),
    ),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({ title: 'external_id', description: "Filter by a product tag's external ID." }),
        t.Array(t.String({ title: 'external_id', description: "A product tag's external ID." }), {
          description: 'Filter by product tag external IDs.',
        }),
      ]),
    ),
  }),
  GetProductTagsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductTagsIdParams: t.Object({ id: t.String() }),
  GetProductTagsIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductTagsIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductTypesQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        externalDocs: { url: '#pagination' },
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    q: t.Optional(
      t.String({
        title: 'q',
        description: "Query to search the product type's searchable fields.",
      }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: "Filter by a product type's ID." }),
        t.Array(t.String({ title: 'id', description: "A product type's ID." }), {
          description: 'Filter by product type IDs.',
        }),
      ]),
    ),
    value: t.Optional(
      t.Union([
        t.String({ title: 'value', description: "Filter by a product type's value." }),
        t.Array(t.String({ title: 'value', description: "A product type's value." }), {
          description: 'Filter by product type values.',
        }),
      ]),
    ),
    created_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'created_at', description: "Filter by the type's creation date." },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'updated_at', description: "Filter by the type's update date." },
      ),
    ),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({ title: 'external_id', description: "Filter by a product type's external ID." }),
        t.Array(t.String({ title: 'external_id', description: "A product type's external ID." }), {
          description: 'Filter by product type external IDs.',
        }),
      ]),
    ),
  }),
  GetProductTypesHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductTypesIdParams: t.Object({ id: t.String() }),
  GetProductTypesIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductTypesIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductVariantsQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    sku: t.Optional(
      t.Union([
        t.String({ title: 'sku', description: "Filter by a product variant's sku." }),
        t.Array(t.String({ title: 'sku', description: "The product variant's sku." }), {
          description: 'Filter by product variant skus.',
        }),
      ]),
    ),
    manage_inventory: t.Optional(
      t.Boolean({
        title: 'manage_inventory',
        description: 'Filter by whether Medusa manages inventory for the product variant.',
      }),
    ),
    allow_backorder: t.Optional(
      t.Boolean({
        title: 'allow_backorder',
        description: 'Filter by whether backorders are allowed for the product variant.',
      }),
    ),
    product_id: t.Optional(
      t.Union([
        t.String({
          title: 'product_id',
          description: 'Filter by a product ID to retrieve its variants.',
        }),
        t.Array(t.String({ title: 'product_id', description: "The product's ID." }), {
          description: 'Filter by product IDs to retrieve their variants.',
        }),
      ]),
    ),
    q: t.Optional(
      t.String({ title: 'q', description: 'Query to search variants by their searchable fields.' }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: "Filter by a product variant's ID." }),
        t.Array(t.String({ title: 'id', description: "The product variant's ID." }), {
          description: 'Filter by product variant IDs.',
        }),
      ]),
    ),
    options: t.Optional(
      t.ObjectString(
        {
          value: t.Optional(t.String({ title: 'value', description: "The option's value." })),
          option_id: t.Optional(t.String({ title: 'option_id', description: "The option's ID." })),
        },
        { description: "Apply filters on the product variant's options." },
      ),
    ),
    created_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by exact value.' }),
              t.Array(t.String(), { title: '$eq', description: 'Filter by exact value.' }),
            ]),
          ),
          $ne: t.Optional(
            t.String({ title: '$ne', description: 'Filter by not equal to the given value.' }),
          ),
          $in: t.Optional(
            t.Array(t.String(), {
              title: '$in',
              description: 'Filter by values included in the given array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String(), {
              title: '$nin',
              description: 'Filter by values not included in the given array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({ title: '$not', description: 'Filter by not equal to the given value.' }),
              t.Object(
                {},
                {
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                },
              ),
              t.Array(t.String(), {
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description: 'Filter by values greater than the given value.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description: 'Filter by values greater than or equal to the given value.',
            }),
          ),
          $lt: t.Optional(
            t.String({ title: '$lt', description: 'Filter by values less than the given value.' }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description: 'Filter by values less than or equal to the given value.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String(), {
              title: '$overlap',
              description: 'Filter to apply on array properties to find overlapping values.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String(), {
              title: '$contains',
              description: 'Filter to apply on array properties to find contained values.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String(), {
              title: '$contained',
              description: 'Filter to apply on array properties to find contained values.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value exists or not.',
            }),
          ),
        },
        { title: 'created_at', description: "Filter by the product variant's creation date." },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by exact value.' }),
              t.Array(t.String(), { title: '$eq', description: 'Filter by exact value.' }),
            ]),
          ),
          $ne: t.Optional(
            t.String({ title: '$ne', description: 'Filter by not equal to the given value.' }),
          ),
          $in: t.Optional(
            t.Array(t.String(), {
              title: '$in',
              description: 'Filter by values included in the given array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String(), {
              title: '$nin',
              description: 'Filter by values not included in the given array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({ title: '$not', description: 'Filter by not equal to the given value.' }),
              t.Object(
                {},
                {
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                },
              ),
              t.Array(t.String(), {
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description: 'Filter by values greater than the given value.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description: 'Filter by values greater than or equal to the given value.',
            }),
          ),
          $lt: t.Optional(
            t.String({ title: '$lt', description: 'Filter by values less than the given value.' }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description: 'Filter by values less than or equal to the given value.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String(), {
              title: '$overlap',
              description: 'Filter to apply on array properties to find overlapping values.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String(), {
              title: '$contains',
              description: 'Filter to apply on array properties to find contained values.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String(), {
              title: '$contained',
              description: 'Filter to apply on array properties to find contained values.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value exists or not.',
            }),
          ),
        },
        { title: 'updated_at', description: "Filter by the product variant's last update date." },
      ),
    ),
    deleted_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by exact value.' }),
              t.Array(t.String(), { title: '$eq', description: 'Filter by exact value.' }),
            ]),
          ),
          $ne: t.Optional(
            t.String({ title: '$ne', description: 'Filter by not equal to the given value.' }),
          ),
          $in: t.Optional(
            t.Array(t.String(), {
              title: '$in',
              description: 'Filter by values included in the given array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String(), {
              title: '$nin',
              description: 'Filter by values not included in the given array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({ title: '$not', description: 'Filter by not equal to the given value.' }),
              t.Object(
                {},
                {
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                },
              ),
              t.Array(t.String(), {
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description: 'Filter by values greater than the given value.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description: 'Filter by values greater than or equal to the given value.',
            }),
          ),
          $lt: t.Optional(
            t.String({ title: '$lt', description: 'Filter by values less than the given value.' }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description: 'Filter by values less than or equal to the given value.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String(), {
              title: '$overlap',
              description: 'Filter to apply on array properties to find overlapping values.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String(), {
              title: '$contains',
              description: 'Filter to apply on array properties to find contained values.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String(), {
              title: '$contained',
              description: 'Filter to apply on array properties to find contained values.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value exists or not.',
            }),
          ),
        },
        { title: 'deleted_at', description: "Filter by the product variant's deletion date." },
      ),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    order: t.Optional(
      t.String({
        externalDocs: { url: '#pagination' },
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    with_deleted: t.Optional(
      t.Boolean({ title: 'with_deleted', description: "The product variant's with deleted." }),
    ),
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
  }),
  GetProductVariantsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductVariantsResponse200: t.Intersect([
    t.Object(
      {
        limit: t.Number({
          title: 'limit',
          description: 'The maximum number of items returned in the list.',
        }),
        offset: t.Number({
          title: 'offset',
          description: 'The number of items skipped before the retrieved list.',
        }),
        count: t.Number({ title: 'count', description: 'The total number of items available.' }),
        estimate_count: t.Optional(
          t.Number({
            title: 'estimate_count',
            description:
              'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
          }),
        ),
      },
      { description: 'The pagination details.' },
    ),
    t.Object(
      {
        variants: t.Array(StoreProductVariantSchema, {
          description: 'The list of product variants.',
        }),
      },
      { description: 'The list of product variants.' },
    ),
  ]),
  GetProductsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    q: t.Optional(
      t.String({
        title: 'q',
        description: "Search term to filter the product's searchable properties.",
      }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: 'Filter by a product ID.' }),
        t.Array(t.String({ title: 'id', description: 'A product ID.' }), {
          description: 'Filter by product IDs.',
        }),
      ]),
    ),
    title: t.Optional(
      t.Union([
        t.String({ title: 'title', description: 'Filter by a title.' }),
        t.Array(t.String({ title: 'title', description: 'A title.' }), {
          description: 'Filter by titles.',
        }),
      ]),
    ),
    handle: t.Optional(
      t.Union([
        t.String({ title: 'handle', description: 'Filter by a product handle.' }),
        t.Array(t.String({ title: 'handle', description: 'A product handle.' }), {
          description: 'Filter by product handles.',
        }),
      ]),
    ),
    is_giftcard: t.Optional(
      t.Boolean({ title: 'is_giftcard', description: 'Whether the product is a gift card.' }),
    ),
    collection_id: t.Optional(
      t.Array(t.String({ title: 'collection_id', description: "A collection's ID." }), {
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/storefront-development/products/collections/products',
          description: "Storefront guide: Retrieve a collection's products.",
        },
        description: "Filter by a collection's ID to retrieve the products in it.",
      }),
    ),
    tag_id: t.Optional(
      t.Union([
        t.String({ title: 'tag_id', description: "Filter by a product tag's ID." }),
        t.Array(t.String({ title: 'tag_id', description: 'A product tag ID.' }), {
          description: 'Filter by product tag IDs.',
        }),
      ]),
    ),
    type_id: t.Optional(
      t.Union([
        t.String({ title: 'type_id', description: "Filter by a product type's ID." }),
        t.Array(t.String({ title: 'type_id', description: 'A product type ID.' }), {
          description: 'Filter by product type IDs.',
        }),
      ]),
    ),
    created_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'created_at', description: "Filter by the product's creation date." },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'An exact match.' }), {
                description: 'Filter by multiple exact matches.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(t.String({ title: '$nin', description: 'The value not to match.' }), {
              description: 'Filter by values not in this array.',
            }),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching this parameter.',
              }),
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by an exact match.' }),
                      t.Array(t.String({ title: '$eq', description: 'The value to match.' }), {
                        description: 'Filter by multiple exact matches.',
                      }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by values not matching this parameter.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String({ title: '$in', description: 'The value to match.' }), {
                      description: 'Filter by values in this array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String({ title: '$nin', description: 'The value to not match' }), {
                      description: 'Filter by values not in this array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by values not matching this parameter',
                      }),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(
                        t.String({ title: '$not', description: 'The values to not match.' }),
                        {
                          description:
                            'Filter by values not matching the values of this parameter.',
                        },
                      ),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description:
                        'Filter by values greater than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description:
                        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description:
                        'Filter by values less than this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description:
                        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String({ title: '$overlap', description: 'The value to match.' }), {
                      description:
                        'Filter arrays that have overlapping values with this parameter.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
                      description:
                        'Filter arrays that contain some of the values of this parameter.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(
                      t.String({ title: '$contained', description: 'The values to match.' }),
                      { description: 'Filter arrays that contain all values of this parameter.' },
                    ),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description:
                        'Filter by whether a value for this parameter exists (not `null`).',
                    }),
                  ),
                },
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(t.String({ title: '$not', description: 'The values to not match.' }), {
                description: 'Filter by values not matching those in this parameter.',
              }),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(t.String({ title: '$overlap', description: 'The values to match.' }), {
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ),
          $contains: t.Optional(
            t.Array(t.String({ title: '$contains', description: 'The values to match.' }), {
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ),
          $contained: t.Optional(
            t.Array(t.String({ title: '$contained', description: 'The values to match.' }), {
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'updated_at', description: "Filter by the product's update date." },
      ),
    ),
    region_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
          description: "Storefront guide: How to show product variants' prices with taxes.",
        },
        title: 'region_id',
        description:
          "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
      }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description:
          'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
      }),
    ),
    sales_channel_id: t.Optional(
      t.Union([
        t.String({
          title: 'sales_channel_id',
          description: 'The ID of a sales channel to retrieve products in it.',
        }),
        t.Array(t.String({ title: 'sales_channel_id', description: "A sales channel's ID." }), {
          description: 'The IDs of sales channels to retrieve products in them.',
        }),
      ]),
    ),
    category_id: t.Optional(
      t.Union([
        t.String({
          title: 'category_id',
          description: 'The ID of a product category to retrieve products in it.',
        }),
        t.Array(t.String({ title: 'category_id', description: "A product category's ID." }), {
          description: 'The ID of product categories to retrieve products in them.',
        }),
      ]),
    ),
    variants: t.Optional(
      t.Intersect([
        t.Object(
          {
            sku: t.Optional(
              t.Union([
                t.String({ title: 'sku', description: "The variant's SKU." }),
                t.Array(t.String({ title: 'sku', description: 'A variant SKU.' }), {
                  description: "The variant's SKUs.",
                }),
              ]),
            ),
            manage_inventory: t.Optional(
              t.Boolean({
                title: 'manage_inventory',
                description: "Filter by whether Medusa manages the variant's inventory.",
              }),
            ),
            allow_backorder: t.Optional(
              t.Boolean({
                title: 'allow_backorder',
                description: 'Filter by whether backorders are allowed for the variant.',
              }),
            ),
            product_id: t.Optional(
              t.Union([
                t.String({
                  title: 'product_id',
                  description: "Filter by the variant's product ID.",
                }),
                t.Array(t.String({ title: 'product_id', description: "A variant's product ID." }), {
                  description: "Filter by the variant's product IDs.",
                }),
              ]),
            ),
            q: t.Optional(
              t.String({
                title: 'q',
                description: "Search term to filter the variant's searchable properties.",
              }),
            ),
            id: t.Optional(
              t.Union([
                t.String({ title: 'id', description: "Filter by the variant's ID." }),
                t.Array(t.String({ title: 'id', description: "A variant's ID." }), {
                  description: "Filter by the variant's IDs.",
                }),
              ]),
            ),
            options: t.Optional(
              t.Object(
                {
                  value: t.Optional(
                    t.String({ title: 'value', description: "Filter by the option's value." }),
                  ),
                  option_id: t.Optional(
                    t.String({
                      title: 'option_id',
                      description: "Filter by the option's option ID.",
                    }),
                  ),
                },
                { description: "Filter by the variant's options." },
              ),
            ),
            created_at: t.Optional(
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by exact value.' }),
                      t.Array(t.String(), { title: '$eq', description: 'Filter by exact value.' }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by not equal to the given value.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String(), {
                      title: '$in',
                      description: 'Filter by values included in the given array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String(), {
                      title: '$nin',
                      description: 'Filter by values not included in the given array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by not equal to the given value.',
                      }),
                      t.Object(
                        {},
                        {
                          title: '$not',
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(t.String(), {
                        title: '$not',
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description: 'Filter by values greater than the given value.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description: 'Filter by values greater than or equal to the given value.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description: 'Filter by values less than the given value.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description: 'Filter by values less than or equal to the given value.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String(), {
                      title: '$overlap',
                      description:
                        'Filter to apply on array properties to find overlapping values.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String(), {
                      title: '$contains',
                      description: 'Filter to apply on array properties to find contained values.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(t.String(), {
                      title: '$contained',
                      description: 'Filter to apply on array properties to find contained values.',
                    }),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description: 'Filter by whether a value exists or not.',
                    }),
                  ),
                },
                { title: 'created_at', description: "The variant's created at." },
              ),
            ),
            updated_at: t.Optional(
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by exact value.' }),
                      t.Array(t.String(), { title: '$eq', description: 'Filter by exact value.' }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by not equal to the given value.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String(), {
                      title: '$in',
                      description: 'Filter by values included in the given array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String(), {
                      title: '$nin',
                      description: 'Filter by values not included in the given array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by not equal to the given value.',
                      }),
                      t.Object(
                        {},
                        {
                          title: '$not',
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(t.String(), {
                        title: '$not',
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description: 'Filter by values greater than the given value.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description: 'Filter by values greater than or equal to the given value.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description: 'Filter by values less than the given value.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description: 'Filter by values less than or equal to the given value.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String(), {
                      title: '$overlap',
                      description:
                        'Filter to apply on array properties to find overlapping values.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String(), {
                      title: '$contains',
                      description: 'Filter to apply on array properties to find contained values.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(t.String(), {
                      title: '$contained',
                      description: 'Filter to apply on array properties to find contained values.',
                    }),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description: 'Filter by whether a value exists or not.',
                    }),
                  ),
                },
                { title: 'updated_at', description: "The variant's updated at." },
              ),
            ),
            deleted_at: t.Optional(
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $eq: t.Optional(
                    t.Union([
                      t.String({ title: '$eq', description: 'Filter by exact value.' }),
                      t.Array(t.String(), { title: '$eq', description: 'Filter by exact value.' }),
                    ]),
                  ),
                  $ne: t.Optional(
                    t.String({
                      title: '$ne',
                      description: 'Filter by not equal to the given value.',
                    }),
                  ),
                  $in: t.Optional(
                    t.Array(t.String(), {
                      title: '$in',
                      description: 'Filter by values included in the given array.',
                    }),
                  ),
                  $nin: t.Optional(
                    t.Array(t.String(), {
                      title: '$nin',
                      description: 'Filter by values not included in the given array.',
                    }),
                  ),
                  $not: t.Optional(
                    t.Union([
                      t.String({
                        title: '$not',
                        description: 'Filter by not equal to the given value.',
                      }),
                      t.Object(
                        {},
                        {
                          title: '$not',
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Array(t.String(), {
                        title: '$not',
                        description:
                          'Filter by values not matching the conditions in this parameter.',
                      }),
                    ]),
                  ),
                  $gt: t.Optional(
                    t.String({
                      title: '$gt',
                      description: 'Filter by values greater than the given value.',
                    }),
                  ),
                  $gte: t.Optional(
                    t.String({
                      title: '$gte',
                      description: 'Filter by values greater than or equal to the given value.',
                    }),
                  ),
                  $lt: t.Optional(
                    t.String({
                      title: '$lt',
                      description: 'Filter by values less than the given value.',
                    }),
                  ),
                  $lte: t.Optional(
                    t.String({
                      title: '$lte',
                      description: 'Filter by values less than or equal to the given value.',
                    }),
                  ),
                  $like: t.Optional(
                    t.String({
                      title: '$like',
                      description: 'Apply a `like` filter. Useful for strings only.',
                    }),
                  ),
                  $re: t.Optional(
                    t.String({
                      title: '$re',
                      description: 'Apply a regex filter. Useful for strings only.',
                    }),
                  ),
                  $ilike: t.Optional(
                    t.String({
                      title: '$ilike',
                      description:
                        'Apply a case-insensitive `like` filter. Useful for strings only.',
                    }),
                  ),
                  $fulltext: t.Optional(
                    t.String({
                      title: '$fulltext',
                      description: 'Filter to apply on full-text properties.',
                    }),
                  ),
                  $overlap: t.Optional(
                    t.Array(t.String(), {
                      title: '$overlap',
                      description:
                        'Filter to apply on array properties to find overlapping values.',
                    }),
                  ),
                  $contains: t.Optional(
                    t.Array(t.String(), {
                      title: '$contains',
                      description: 'Filter to apply on array properties to find contained values.',
                    }),
                  ),
                  $contained: t.Optional(
                    t.Array(t.String(), {
                      title: '$contained',
                      description: 'Filter to apply on array properties to find contained values.',
                    }),
                  ),
                  $exists: t.Optional(
                    t.Boolean({
                      title: '$exists',
                      description: 'Filter by whether a value exists or not.',
                    }),
                  ),
                },
                { title: 'deleted_at', description: "The variant's deleted at." },
              ),
            ),
            limit: t.Optional(
              t.Number({
                externalDocs: { url: '#pagination' },
                title: 'limit',
                description: 'Limit the number of items returned in the list.',
              }),
            ),
            offset: t.Optional(
              t.Number({
                externalDocs: { url: '#pagination' },
                title: 'offset',
                description: 'The number of items to skip when retrieving a list.',
              }),
            ),
            order: t.Optional(
              t.String({
                externalDocs: { url: '#pagination' },
                title: 'order',
                description:
                  'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
              }),
            ),
            with_deleted: t.Optional(
              t.Boolean({ title: 'with_deleted', description: "The variant's with deleted." }),
            ),
            fields: t.Optional(
              t.String({
                externalDocs: { url: '#select-fields-and-relations' },
                title: 'fields',
                description:
                  'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
              }),
            ),
            $and: t.Optional(
              t.Array(t.Object({}), {
                title: '$and',
                description:
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              }),
            ),
            $or: t.Optional(
              t.Array(t.Object({}), {
                title: '$or',
                description:
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              }),
            ),
          },
          { description: "The product's variants." },
        ),
        t.Object(
          {
            sku: t.Optional(
              t.Union([
                t.String({ title: 'sku', description: "Filter by the variant's sku." }),
                t.Array(t.String({ title: 'sku', description: "A variant's sku." }), {
                  description: "Filter by the variant's skus.",
                }),
              ]),
            ),
            ean: t.Optional(
              t.Union([
                t.String({ title: 'ean', description: "Filter by the variant's ean." }),
                t.Array(t.String({ title: 'ean', description: "A variant's ean." }), {
                  description: "Filter by the variant's eans.",
                }),
              ]),
            ),
            upc: t.Optional(
              t.Union([
                t.String({ title: 'upc', description: "Filter by the variant's upc." }),
                t.Array(t.String({ title: 'upc', description: "A variant's upc." }), {
                  description: "Filter by the variant's upcs.",
                }),
              ]),
            ),
            barcode: t.Optional(
              t.Union([
                t.String({ title: 'barcode', description: "Filter by the variant's barcode." }),
                t.Array(t.String({ title: 'barcode', description: "A variant's barcode." }), {
                  description: "Filter by the variant's barcodes.",
                }),
              ]),
            ),
          },
          { description: 'Filter the products by their variants.' },
        ),
      ]),
    ),
    country_code: t.Optional(
      t.String({ title: 'country_code', description: "The product's country code." }),
    ),
    cart_id: t.Optional(t.String({ title: 'cart_id', description: "The product's cart id." })),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    external_id: t.Optional(
      t.Union([
        t.String({ title: 'external_id', description: "Filter by a product's external ID." }),
        t.Array(t.String({ title: 'external_id', description: 'The external ID.' }), {
          description: 'Filter by external IDs.',
        }),
      ]),
    ),
    option_value_id: t.Optional(
      t.Union([
        t.String({
          title: 'option_value_id',
          description:
            'Filter by a product option value ID to retrieve products that have variants with that option value.',
        }),
        t.Array(
          t.String({ title: 'option_value_id', description: 'The product option value ID.' }),
          {
            description:
              'Filter by product option value IDs to retrieve products that have variants with those option values.',
          },
        ),
      ]),
    ),
    option_id: t.Optional(
      t.Union([
        t.String({
          title: 'option_id',
          description:
            'Filter by a product option ID to retrieve products that have variants with that option.',
        }),
        t.Array(t.String({ title: 'option_id', description: 'The product option ID.' }), {
          description:
            'Filter by product option IDs to retrieve products that have variants with those options.',
        }),
      ]),
    ),
  }),
  GetProductsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductsIdParams: t.Object({ id: t.String() }),
  GetProductsIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    region_id: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/storefront-development/products/price/examples/tax-price',
          description: "Storefront guide: How to show product variants' prices with taxes.",
        },
        title: 'region_id',
        description:
          "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
      }),
    ),
    country_code: t.Optional(
      t.String({
        title: 'country_code',
        description:
          "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
      }),
    ),
    province: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
          description: 'Learn more about ISO 3166-2',
        },
        example: 'us-ca',
        title: 'province',
        description:
          'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
      }),
    ),
    cart_id: t.Optional(
      t.String({
        title: 'cart_id',
        description:
          "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetProductsIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetRegionsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    q: t.Optional(
      t.String({
        title: 'q',
        description: "Search term to filter the region's searchable properties.",
      }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ title: 'id', description: "Filter by a region's ID." }),
        t.Array(t.String({ title: 'id', description: "A region's ID." }), {
          description: 'Filter by region IDs.',
        }),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ title: 'name', description: 'Filter by a region name.' }),
        t.Array(t.String({ title: 'name', description: "A region's name." }), {
          description: 'Filter by region names.',
        }),
      ]),
    ),
    currency_code: t.Optional(
      t.Union([
        t.String({
          title: 'currency_code',
          description: 'Filter by a currency code to retrieve regions that use that code.',
        }),
        t.Array(t.String({ title: 'currency_code', description: 'A currency code.' }), {
          description: 'Filter by currency codes to retrieve regions that use one of these codes.',
        }),
      ]),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetRegionsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetRegionsResponse200: t.Intersect([
    t.Object(
      {
        limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
        offset: t.Number({
          title: 'offset',
          description: 'The number of items skipped before retrieving the returned items.',
        }),
        count: t.Number({ title: 'count', description: 'The total number of items.' }),
      },
      { description: 'The paginated list of regions.' },
    ),
    t.Object(
      { regions: t.Array(StoreRegionSchema, { description: 'The list of regions.' }) },
      { description: 'The paginated list of regions.' },
    ),
  ]),
  GetRegionsIdParams: t.Object({ id: t.String() }),
  GetRegionsIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetRegionsIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetRegionsIdResponse200: t.Object(
    { region: StoreRegionSchema },
    { description: "The region's details." },
  ),
  GetReturnReasonsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetReturnReasonsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetReturnReasonsResponse200: t.Intersect([
    t.Object(
      {
        limit: t.Number({ title: 'limit', description: 'The maximum number of items returned.' }),
        offset: t.Number({
          title: 'offset',
          description: 'The number of items skipped before retrieving the returned items.',
        }),
        count: t.Number({ title: 'count', description: 'The total number of items.' }),
      },
      { description: 'The paginated list of return reasons.' },
    ),
    t.Object(
      {
        return_reasons: t.Array(StoreReturnReasonSchema, {
          description: 'The list of return reasons.',
        }),
      },
      { description: 'The paginated list of return reasons.' },
    ),
  ]),
  GetReturnReasonsIdParams: t.Object({ id: t.String() }),
  GetReturnReasonsIdQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetReturnReasonsIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostReturnsQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostReturnsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostSearchQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostSearchHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store/publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostSearchBody: t.Union([
    t.Object(
      {
        queries: t.Array(
          t.Intersect([
            t.Object(
              {
                entity: t.String({
                  title: 'entity',
                  description:
                    'The name of the index to query, which defaults to the index whose name\nequals the entity.',
                }),
                fields: t.Optional(
                  t.Array(t.String({ title: 'fields', description: "A field's dotted path." }), {
                    description:
                      'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
                  }),
                ),
                filters: t.Optional(
                  t.Intersect([
                    t.Object(
                      {
                        $and: t.Optional(
                          t.Array(t.Object({}), {
                            title: '$and',
                            description:
                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $or: t.Optional(
                          t.Array(t.Object({}), {
                            title: '$or',
                            description:
                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                          }),
                        ),
                        $not: t.Optional(
                          t.Intersect([
                            t.Object(
                              {
                                $and: t.Optional(
                                  t.Array(t.Object({}), {
                                    title: '$and',
                                    description:
                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $or: t.Optional(
                                  t.Array(t.Object({}), {
                                    title: '$or',
                                    description:
                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                  }),
                                ),
                                $not: t.Optional(
                                  t.Intersect([
                                    t.Object(
                                      {
                                        $and: t.Optional(
                                          t.Array(t.Object({}), {
                                            title: '$and',
                                            description:
                                              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                          }),
                                        ),
                                        $or: t.Optional(
                                          t.Array(t.Object({}), {
                                            title: '$or',
                                            description:
                                              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                          }),
                                        ),
                                        $not: t.Optional(
                                          t.Intersect([
                                            t.Object(
                                              {
                                                $and: t.Optional(
                                                  t.Array(t.Object({}), {
                                                    title: '$and',
                                                    description:
                                                      "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                  }),
                                                ),
                                                $or: t.Optional(
                                                  t.Array(t.Object({}), {
                                                    title: '$or',
                                                    description:
                                                      "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                  }),
                                                ),
                                                $not: t.Optional(
                                                  t.Intersect([
                                                    t.Object(
                                                      {},
                                                      {
                                                        description:
                                                          'Filter by values not matching the conditions in this parameter.',
                                                      },
                                                    ),
                                                    t.Object(
                                                      {},
                                                      {
                                                        description:
                                                          'Filter by values not matching the conditions in this parameter.',
                                                      },
                                                    ),
                                                  ]),
                                                ),
                                                q: t.Optional(
                                                  t.String({
                                                    title: 'q',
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
                                            t.Object(
                                              {},
                                              {
                                                description:
                                                  'Filter by values not matching the conditions in this parameter.',
                                              },
                                            ),
                                          ]),
                                        ),
                                        q: t.Optional(
                                          t.String({
                                            title: 'q',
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
                                    t.Object(
                                      {},
                                      {
                                        description:
                                          'Filter by values not matching the conditions in this parameter.',
                                      },
                                    ),
                                  ]),
                                ),
                                q: t.Optional(
                                  t.String({
                                    title: 'q',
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
                            t.Object(
                              {},
                              {
                                description:
                                  'Filter by values not matching the conditions in this parameter.',
                              },
                            ),
                          ]),
                        ),
                        q: t.Optional(
                          t.String({
                            title: 'q',
                            description: 'The free-text query to match the documents against.',
                          }),
                        ),
                      },
                      {
                        description: 'The filters to apply, including the free-text query as `q`.',
                      },
                    ),
                    t.Object(
                      {},
                      {
                        description: 'The filters to apply, including the free-text query as `q`.',
                      },
                    ),
                  ]),
                ),
                pagination: t.Optional(SearchPaginationSchema),
              },
              { description: "A single query to run against one of the store's search indexes." },
            ),
            t.Object(
              { search_options: t.Optional(SearchOptionsSchema) },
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
    t.Intersect([
      t.Object(
        {
          entity: t.String({
            title: 'entity',
            description:
              'The name of the index to query, which defaults to the index whose name\nequals the entity.',
          }),
          fields: t.Optional(
            t.Array(t.String({ title: 'fields', description: "A field's dotted path." }), {
              description:
                'The dotted paths of the fields the search engine returns. Only fields stored in the search index can be passed here.',
            }),
          ),
          filters: t.Optional(
            t.Intersect([
              t.Object(
                {
                  $and: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$and',
                      description:
                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $or: t.Optional(
                    t.Array(t.Object({}), {
                      title: '$or',
                      description:
                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                    }),
                  ),
                  $not: t.Optional(
                    t.Intersect([
                      t.Object(
                        {
                          $and: t.Optional(
                            t.Array(t.Object({}), {
                              title: '$and',
                              description:
                                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                            }),
                          ),
                          $or: t.Optional(
                            t.Array(t.Object({}), {
                              title: '$or',
                              description:
                                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                            }),
                          ),
                          $not: t.Optional(
                            t.Intersect([
                              t.Object(
                                {
                                  $and: t.Optional(
                                    t.Array(t.Object({}), {
                                      title: '$and',
                                      description:
                                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                    }),
                                  ),
                                  $or: t.Optional(
                                    t.Array(t.Object({}), {
                                      title: '$or',
                                      description:
                                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                    }),
                                  ),
                                  $not: t.Optional(
                                    t.Intersect([
                                      t.Object(
                                        {
                                          $and: t.Optional(
                                            t.Array(t.Object({}), {
                                              title: '$and',
                                              description:
                                                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                            }),
                                          ),
                                          $or: t.Optional(
                                            t.Array(t.Object({}), {
                                              title: '$or',
                                              description:
                                                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                            }),
                                          ),
                                          $not: t.Optional(
                                            t.Intersect([
                                              t.Object(
                                                {
                                                  $and: t.Optional(
                                                    t.Array(t.Object({}), {
                                                      title: '$and',
                                                      description:
                                                        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                                                    }),
                                                  ),
                                                  $or: t.Optional(
                                                    t.Array(t.Object({}), {
                                                      title: '$or',
                                                      description:
                                                        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                                                    }),
                                                  ),
                                                  $not: t.Optional(
                                                    t.Intersect([
                                                      t.Object(
                                                        {},
                                                        {
                                                          description:
                                                            'Filter by values not matching the conditions in this parameter.',
                                                        },
                                                      ),
                                                      t.Object(
                                                        {},
                                                        {
                                                          description:
                                                            'Filter by values not matching the conditions in this parameter.',
                                                        },
                                                      ),
                                                    ]),
                                                  ),
                                                  q: t.Optional(
                                                    t.String({
                                                      title: 'q',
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
                                              t.Object(
                                                {},
                                                {
                                                  description:
                                                    'Filter by values not matching the conditions in this parameter.',
                                                },
                                              ),
                                            ]),
                                          ),
                                          q: t.Optional(
                                            t.String({
                                              title: 'q',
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
                                      t.Object(
                                        {},
                                        {
                                          description:
                                            'Filter by values not matching the conditions in this parameter.',
                                        },
                                      ),
                                    ]),
                                  ),
                                  q: t.Optional(
                                    t.String({
                                      title: 'q',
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
                              t.Object(
                                {},
                                {
                                  description:
                                    'Filter by values not matching the conditions in this parameter.',
                                },
                              ),
                            ]),
                          ),
                          q: t.Optional(
                            t.String({
                              title: 'q',
                              description: 'The free-text query to match the documents against.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                      t.Object(
                        {},
                        {
                          description:
                            'Filter by values not matching the conditions in this parameter.',
                        },
                      ),
                    ]),
                  ),
                  q: t.Optional(
                    t.String({
                      title: 'q',
                      description: 'The free-text query to match the documents against.',
                    }),
                  ),
                },
                { description: 'The filters to apply, including the free-text query as `q`.' },
              ),
              t.Object(
                {},
                { description: 'The filters to apply, including the free-text query as `q`.' },
              ),
            ]),
          ),
          pagination: t.Optional(SearchPaginationSchema),
        },
        { description: "A single query to run against one of the store's search indexes." },
      ),
      t.Object(
        { search_options: t.Optional(SearchOptionsSchema) },
        { description: 'The options changing how the query is matched, scored, and aggregated.' },
      ),
    ]),
  ]),
  PostSearchResponse200: t.Object(
    {
      results: t.Array(
        t.Object(
          {
            hits: t.Array(
              t.Object(
                {
                  id: t.String({
                    title: 'id',
                    description:
                      "The value of the index's primary key for this document. `query.search` uses\nit to hydrate the rest of the entity through `query.graph`.",
                  }),
                  score: t.Optional(
                    t.Number({
                      title: 'score',
                      description:
                        "The hit's relevance score. It's only returned when the query enables `include_score`.",
                    }),
                  ),
                  document: t.Object(
                    {},
                    {
                      description:
                        'The retrievable fields the search engine returned for this document.',
                    },
                  ),
                  highlights: t.Optional(
                    t.Object(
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
            facets: t.Optional(
              t.Object(
                {},
                { description: 'The computed facets, keyed by the field they were requested on.' },
              ),
            ),
            metadata: SearchResultMetadataSchema,
            provider_metadata: t.Optional(
              t.Object(
                {},
                {
                  description: 'Extra details the search provider returned, passed through as-is.',
                },
              ),
            ),
          },
          { description: 'The results of one of the posted queries.' },
        ),
        { description: 'The results of the posted queries, in the order they were sent in.' },
      ),
    },
    { description: 'The results of the search queries.' },
  ),
  GetShippingOptionsQuery: t.Object({
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    order: t.Optional(
      t.String({
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    cart_id: t.String({
      title: 'cart_id',
      description: 'The ID of the cart to retrieve its shipping options.',
    }),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    is_return: t.Optional(
      t.Boolean({
        title: 'is_return',
        description: 'Whether the shipping option can be used for returns.',
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetShippingOptionsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostShippingOptionsIdCalculateParams: t.Object({ id: t.String() }),
  PostShippingOptionsIdCalculateQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
  }),
  PostShippingOptionsIdCalculateHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostShippingOptionsIdCalculateBody: t.Object(
    {
      cart_id: t.String({
        title: 'cart_id',
        description: 'The ID of the cart the shipping option is used in.',
      }),
      data: t.Optional(
        t.Object(
          {},
          {
            externalDocs: {
              url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
            },
            description:
              "Custom data that's useful for the fulfillment provider to calculate the price.",
          },
        ),
      ),
    },
    { description: "The calculation's details." },
  ),
  GetStoreCreditAccountsQuery: t.Object({
    currency_code: t.Optional(
      t.String({
        example: 'usd',
        title: 'currency_code',
        description: "Filter by the store credit account's currency code.",
      }),
    ),
    created_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
                description: 'Filter by an exact match.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(
              t.String({ title: '$nin', description: 'Filter by values not in this array.' }),
              { description: 'Filter by values not in this array.' },
            ),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              t.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(
                t.String({
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(
              t.String({
                title: '$overlap',
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: t.Optional(
            t.Array(
              t.String({
                title: '$contains',
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: t.Optional(
            t.Array(
              t.String({
                title: '$contained',
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'created_at', description: "Filter by a store credit account's creation date." },
      ),
    ),
    updated_at: t.Optional(
      t.ObjectString(
        {
          $and: t.Optional(
            t.Array(t.Object({}), {
              title: '$and',
              description:
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $or: t.Optional(
            t.Array(t.Object({}), {
              title: '$or',
              description:
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            }),
          ),
          $eq: t.Optional(
            t.Union([
              t.String({ title: '$eq', description: 'Filter by an exact match.' }),
              t.Array(t.String({ title: '$eq', description: 'Filter by an exact match.' }), {
                description: 'Filter by an exact match.',
              }),
            ]),
          ),
          $ne: t.Optional(
            t.String({
              title: '$ne',
              description: 'Filter by values not equal to this parameter.',
            }),
          ),
          $in: t.Optional(
            t.Array(t.String({ title: '$in', description: 'Filter by values in this array.' }), {
              description: 'Filter by values in this array.',
            }),
          ),
          $nin: t.Optional(
            t.Array(
              t.String({ title: '$nin', description: 'Filter by values not in this array.' }),
              { description: 'Filter by values not in this array.' },
            ),
          ),
          $not: t.Optional(
            t.Union([
              t.String({
                title: '$not',
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
              t.Object(
                {},
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
              t.Array(
                t.String({
                  title: '$not',
                  description: 'Filter by values not matching the conditions in this parameter.',
                }),
                { description: 'Filter by values not matching the conditions in this parameter.' },
              ),
            ]),
          ),
          $gt: t.Optional(
            t.String({
              title: '$gt',
              description:
                'Filter by values greater than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $gte: t.Optional(
            t.String({
              title: '$gte',
              description:
                'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lt: t.Optional(
            t.String({
              title: '$lt',
              description:
                'Filter by values less than this parameter. Useful for numbers and dates only.',
            }),
          ),
          $lte: t.Optional(
            t.String({
              title: '$lte',
              description:
                'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
            }),
          ),
          $like: t.Optional(
            t.String({
              title: '$like',
              description: 'Apply a `like` filter. Useful for strings only.',
            }),
          ),
          $re: t.Optional(
            t.String({
              title: '$re',
              description: 'Apply a regex filter. Useful for strings only.',
            }),
          ),
          $ilike: t.Optional(
            t.String({
              title: '$ilike',
              description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
            }),
          ),
          $fulltext: t.Optional(
            t.String({
              title: '$fulltext',
              description: 'Filter to apply on full-text properties.',
            }),
          ),
          $overlap: t.Optional(
            t.Array(
              t.String({
                title: '$overlap',
                description: 'Filter arrays that have overlapping values with this parameter.',
              }),
              { description: 'Filter arrays that have overlapping values with this parameter.' },
            ),
          ),
          $contains: t.Optional(
            t.Array(
              t.String({
                title: '$contains',
                description: 'Filter arrays that contain some of the values of this parameter.',
              }),
              { description: 'Filter arrays that contain some of the values of this parameter.' },
            ),
          ),
          $contained: t.Optional(
            t.Array(
              t.String({
                title: '$contained',
                description: 'Filter arrays that contain all values of this parameter.',
              }),
              { description: 'Filter arrays that contain all values of this parameter.' },
            ),
          ),
          $exists: t.Optional(
            t.Boolean({
              title: '$exists',
              description: 'Filter by whether a value for this parameter exists (not `null`).',
            }),
          ),
        },
        { title: 'updated_at', description: "Filter by a store credit account's update date." },
      ),
    ),
    limit: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'limit',
        description: 'Limit the number of items returned in the list.',
      }),
    ),
    offset: t.Optional(
      t.Number({
        externalDocs: { url: '#pagination' },
        title: 'offset',
        description: 'The number of items to skip when retrieving a list.',
      }),
    ),
    order: t.Optional(
      t.String({
        externalDocs: { url: '#pagination' },
        title: 'order',
        description:
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
      }),
    ),
    fields: t.Optional(
      t.String({
        externalDocs: { url: '#select-fields-and-relations' },
        title: 'fields',
        description:
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
      }),
    ),
    $and: t.Optional(
      t.Array(t.Object({}), {
        title: '$and',
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: t.Optional(
      t.Array(t.Object({}), {
        title: '$or',
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
    with_deleted: t.Optional(
      t.Boolean({
        title: 'with_deleted',
        description: 'Whether to include deleted records in the result.',
      }),
    ),
  }),
  GetStoreCreditAccountsHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostStoreCreditAccountsClaimQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  PostStoreCreditAccountsClaimHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetStoreCreditAccountsIdParams: t.Object({ id: t.String() }),
  GetStoreCreditAccountsIdQuery: t.Object({
    locale: t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
  GetStoreCreditAccountsIdHeaders: t.Object({
    'x-publishable-api-key': t.String({
      externalDocs: { url: 'https://docs.medusajs.com/api/store#publishable-api-key' },
    }),
    'x-medusa-locale': t.Optional(
      t.String({
        externalDocs: {
          url: 'https://docs.medusajs.com/resources/commerce-modules/translation/storefront',
          description: 'Learn more in the Serve Translations in Storefront guide.',
        },
        example: 'en-US',
      }),
    ),
  }),
} as const

export type StoreModel = { [k in keyof typeof StoreModel]: UnwrapSchema<(typeof StoreModel)[k]> }
