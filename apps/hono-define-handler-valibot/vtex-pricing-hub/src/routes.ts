import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ConfigExternalPriceSourceRequestSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
      ),
    ),
    appName: v.pipe(
      v.string(),
      v.description('Name of the app that communicates with the external pricing source'),
    ),
  }),
  v.metadata({ examples: [{ active: true, appName: 'apiexamples_app_name' }] }),
)

export type ConfigExternalPriceSourceRequest = v.InferOutput<
  typeof ConfigExternalPriceSourceRequestSchema
>

export const ItemsSchema = v.pipe(
  v.array(
    v.pipe(
      v.object({
        brandId: v.pipe(
          v.optional(v.string(), '2000000'),
          v.description('This is the brand ID for the item'),
        ),
        categoriesIds: v.pipe(
          v.optional(
            v.array(
              v.pipe(
                v.optional(v.string(), '1'),
                v.description('ID of a category that will be used to compute the price'),
              ),
            ),
            ['1'],
          ),
          v.description('ID of the categories that will be used to compute the price'),
        ),
        index: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            "This is the index of the item at Checkout's cart. It has to be unique in the items array",
          ),
        ),
        priceTableIds: v.pipe(
          v.optional(
            v.array(
              v.pipe(
                v.optional(v.string(), '1'),
                v.description('ID of a price table that will be used to compute the price'),
              ),
            ),
            ['1'],
          ),
          v.description(
            'IDs of the price tables that will be used to compute the price. More than one price table might be passed to the array. The final price rule might be more complex than the lowest or the highest price',
          ),
        ),
        quantity: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description(
            'This is the amount of items that will be priced. It is possible to have a volume discount for many repeated items. Hence, the price may not be the quantity of the item multiplied by the unitary price',
          ),
        ),
        sellerId: v.pipe(
          v.optional(v.string(), '1'),
          v.description('This is the seller ID for the item'),
        ),
        skuId: v.pipe(
          v.optional(v.string(), '13'),
          v.description('This is the sku id of the item that will be priced'),
        ),
      }),
      v.description('Each item to be priced by Pricing Hub'),
    ),
  ),
  v.description('The list of items that are to be priced by Pricing Hub'),
)

export type Items = v.InferOutput<typeof ItemsSchema>

export const GetPricesRequestObjectSchema = v.pipe(
  v.object({
    UtmCampaign: v.pipe(
      v.optional(v.string(), 'summer'),
      v.description(
        'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
      ),
    ),
    UtmInternalCampaign: v.pipe(
      v.optional(v.string(), 'sale'),
      v.description(
        'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
      ),
    ),
    UtmMedium: v.pipe(
      v.optional(v.string(), 'social'),
      v.description(
        'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
      ),
    ),
    UtmSource: v.pipe(
      v.optional(v.string(), 'facebook'),
      v.description(
        'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
      ),
    ),
    email: v.pipe(
      v.optional(v.string(), 'customer@email.com'),
      v.description("The customer's email address. If there is no value, use an empty string"),
    ),
    items: ItemsSchema,
    salesChannel: v.pipe(
      v.optional(v.string(), '1'),
      v.description("Represents Checkout's sales channel"),
    ),
  }),
  v.metadata({
    examples: [
      {
        UtmCampaign: 'summer',
        UtmInternalCampaign: 'sale',
        UtmMedium: 'social',
        UtmSource: 'facebook',
        email: 'customer@email.com',
        items: [
          {
            brandId: '2000000',
            categoriesIds: ['1'],
            index: 0,
            priceTableIds: [],
            quantity: 1,
            sellerId: '1',
            skuId: '13',
          },
        ],
        salesChannel: '1',
      },
    ],
  }),
)

export type GetPricesRequestObject = v.InferOutput<typeof GetPricesRequestObjectSchema>

export const Item1Schema = v.object({
  costPrice: v.pipe(
    v.number(),
    v.description(
      'The cost price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency.',
    ),
  ),
  index: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description("The same index referring to Checkout's cart that was passed to the API"),
  ),
  listPrice: v.pipe(
    v.number(),
    v.description(
      'The list price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
    ),
  ),
  price: v.pipe(
    v.number(),
    v.description(
      'The price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
    ),
  ),
  priceTable: v.pipe(v.string(), v.description('The price table that was used to price the item')),
  priceValidUntil: v.pipe(
    v.string(),
    v.description(
      'The moment up until the price is valid. After that moment, it will be necessary to call the pricing API again. The format of the string is in RFC3339',
    ),
  ),
  skuId: v.pipe(v.string(), v.description('The same skuId that was passed to the API')),
})

export type Item1 = v.InferOutput<typeof Item1Schema>

export const Response2Schema = v.object({
  items: v.pipe(
    v.array(Item1Schema),
    v.description('List of items and their respective prices applied by Pricing Hub'),
  ),
})

export type Response2 = v.InferOutput<typeof Response2Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiPricingHubPricesHandler = defineHandler({
  query: v.object({ accountName: v.optional(v.string(), 'apiexamples') }),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
  }),
  json: GetPricesRequestObjectSchema,
  response: Response2Schema,
})

export const putConfigHandler = defineHandler({
  query: v.partial(v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] })) })),
  header: v.object({
    accept: v.optional(v.string(), 'application/json'),
    'content-type': v.optional(v.string(), 'application/json'),
    'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
  }),
  json: ConfigExternalPriceSourceRequestSchema,
})
