import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConfigExternalPriceSourceRequestSchema = z
  .object({
    active: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
      })
      .exactOptional(),
    appName: z
      .string()
      .meta({ description: 'Name of the app that communicates with the external pricing source' }),
  })
  .meta({ examples: [{ active: true, appName: 'apiexamples_app_name' }] })

export type ConfigExternalPriceSourceRequest = z.infer<
  typeof ConfigExternalPriceSourceRequestSchema
>

export const ItemsSchema = z
  .array(
    z
      .object({
        brandId: z
          .string()
          .default('2000000')
          .meta({ description: 'This is the brand ID for the item' }),
        categoriesIds: z
          .array(
            z
              .string()
              .default('1')
              .meta({ description: 'ID of a category that will be used to compute the price' }),
          )
          .default(['1'])
          .meta({ description: 'ID of the categories that will be used to compute the price' }),
        index: z
          .int()
          .default(0)
          .meta({
            description:
              "This is the index of the item at Checkout's cart. It has to be unique in the items array",
          }),
        priceTableIds: z
          .array(
            z
              .string()
              .default('1')
              .meta({ description: 'ID of a price table that will be used to compute the price' }),
          )
          .default(['1'])
          .meta({
            description:
              'IDs of the price tables that will be used to compute the price. More than one price table might be passed to the array. The final price rule might be more complex than the lowest or the highest price',
          }),
        quantity: z
          .int()
          .default(1)
          .meta({
            description:
              'This is the amount of items that will be priced. It is possible to have a volume discount for many repeated items. Hence, the price may not be the quantity of the item multiplied by the unitary price',
          }),
        sellerId: z
          .string()
          .default('1')
          .meta({ description: 'This is the seller ID for the item' }),
        skuId: z
          .string()
          .default('13')
          .meta({ description: 'This is the sku id of the item that will be priced' }),
      })
      .meta({ description: 'Each item to be priced by Pricing Hub' }),
  )
  .meta({ description: 'The list of items that are to be priced by Pricing Hub' })

export type Items = z.infer<typeof ItemsSchema>

export const GetPricesRequestObjectSchema = z
  .object({
    UtmCampaign: z
      .string()
      .default('summer')
      .meta({
        description:
          'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
      })
      .exactOptional(),
    UtmInternalCampaign: z
      .string()
      .default('sale')
      .meta({
        description:
          'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
      })
      .exactOptional(),
    UtmMedium: z
      .string()
      .default('social')
      .meta({
        description:
          'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
      })
      .exactOptional(),
    UtmSource: z
      .string()
      .default('facebook')
      .meta({
        description:
          'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
      })
      .exactOptional(),
    email: z
      .string()
      .default('customer@email.com')
      .meta({
        description: "The customer's email address. If there is no value, use an empty string",
      }),
    items: ItemsSchema,
    salesChannel: z
      .string()
      .default('1')
      .meta({ description: "Represents Checkout's sales channel" }),
  })
  .meta({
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
  })

export type GetPricesRequestObject = z.infer<typeof GetPricesRequestObjectSchema>

export const Item1Schema = z.object({
  costPrice: z
    .number()
    .meta({
      description:
        'The cost price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency.',
    }),
  index: z
    .int()
    .meta({
      description: "The same index referring to Checkout's cart that was passed to the API",
    }),
  listPrice: z
    .number()
    .meta({
      description:
        'The list price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
    }),
  price: z
    .number()
    .meta({
      description:
        'The price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
    }),
  priceTable: z.string().meta({ description: 'The price table that was used to price the item' }),
  priceValidUntil: z
    .string()
    .meta({
      description:
        'The moment up until the price is valid. After that moment, it will be necessary to call the pricing API again. The format of the string is in RFC3339',
    }),
  skuId: z.string().meta({ description: 'The same skuId that was passed to the API' }),
})

export type Item1 = z.infer<typeof Item1Schema>

export const Response2Schema = z.object({
  items: z
    .array(Item1Schema)
    .meta({ description: 'List of items and their respective prices applied by Pricing Hub' }),
})

export type Response2 = z.infer<typeof Response2Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiPricingHubPricesHandler = defineHandler({
  query: z.object({ accountName: z.string().default('apiexamples') }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
  }),
  json: GetPricesRequestObjectSchema,
  response: Response2Schema,
})

export const putConfigHandler = defineHandler({
  query: z.object({
    an: z
      .string()
      .meta({ examples: ['apiexamples'] })
      .exactOptional(),
  }),
  header: z.object({
    accept: z.string().default('application/json'),
    'content-type': z.string().default('application/json'),
    'x-vtex-api-appkey': z.string().default('{{X-VTEX-API-AppKey}}'),
    'x-vtex-api-apptoken': z.string().default('{{X-VTEX-API-AppToken}}'),
  }),
  json: ConfigExternalPriceSourceRequestSchema,
})
