import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ConfigExternalPriceSourceRequestSchema = type({
  'active?': type('boolean').describe(
    'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
  ),
  appName: type('string').describe(
    'Name of the app that communicates with the external pricing source',
  ),
})

export type ConfigExternalPriceSourceRequest = typeof ConfigExternalPriceSourceRequestSchema.infer

export const ItemsSchema = type(
  type({
    brandId: type('string').describe('This is the brand ID for the item'),
    categoriesIds: type(
      type('string').describe('ID of a category that will be used to compute the price'),
    )
      .array()
      .describe('ID of the categories that will be used to compute the price'),
    index: type('number.integer').describe(
      "This is the index of the item at Checkout's cart. It has to be unique in the items array",
    ),
    priceTableIds: type(
      type('string').describe('ID of a price table that will be used to compute the price'),
    )
      .array()
      .describe(
        'IDs of the price tables that will be used to compute the price. More than one price table might be passed to the array. The final price rule might be more complex than the lowest or the highest price',
      ),
    quantity: type('number.integer').describe(
      'This is the amount of items that will be priced. It is possible to have a volume discount for many repeated items. Hence, the price may not be the quantity of the item multiplied by the unitary price',
    ),
    sellerId: type('string').describe('This is the seller ID for the item'),
    skuId: type('string').describe('This is the sku id of the item that will be priced'),
  }).describe('Each item to be priced by Pricing Hub'),
)
  .array()
  .describe('The list of items that are to be priced by Pricing Hub')

export type Items = typeof ItemsSchema.infer

export const GetPricesRequestObjectSchema = type({
  'UtmCampaign?': type('string').describe(
    'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
  ),
  'UtmInternalCampaign?': type('string').describe(
    'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
  ),
  'UtmMedium?': type('string').describe(
    'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
  ),
  'UtmSource?': type('string').describe(
    'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
  ),
  email: type('string').describe(
    "The customer's email address. If there is no value, use an empty string",
  ),
  items: ItemsSchema,
  salesChannel: type('string').describe("Represents Checkout's sales channel"),
})

export type GetPricesRequestObject = typeof GetPricesRequestObjectSchema.infer

export const Item1Schema = type({
  costPrice: type('number').describe(
    'The cost price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency.',
  ),
  index: type('number.integer').describe(
    "The same index referring to Checkout's cart that was passed to the API",
  ),
  listPrice: type('number').describe(
    'The list price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
  ),
  price: type('number').describe(
    'The price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
  ),
  priceTable: type('string').describe('The price table that was used to price the item'),
  priceValidUntil: type('string').describe(
    'The moment up until the price is valid. After that moment, it will be necessary to call the pricing API again. The format of the string is in RFC3339',
  ),
  skuId: type('string').describe('The same skuId that was passed to the API'),
})

export type Item1 = typeof Item1Schema.infer

export const Response2Schema = type({
  items: type(Item1Schema)
    .array()
    .describe('List of items and their respective prices applied by Pricing Hub'),
})

export type Response2 = typeof Response2Schema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiPricingHubPricesHandler = defineHandler({
  query: { '~standard': type({ accountName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    })['~standard'],
  },
  json: { '~standard': GetPricesRequestObjectSchema['~standard'] },
  response: { '~standard': Response2Schema['~standard'] },
})

export const putConfigHandler = defineHandler({
  query: { '~standard': type({ 'an?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'x-vtex-api-appkey': 'string',
      'x-vtex-api-apptoken': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfigExternalPriceSourceRequestSchema['~standard'] },
})
