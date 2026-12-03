import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ConfigExternalPriceSourceRequestSchema = Schema.Struct({
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
  }),
  appName: Schema.String.annotate({
    description: 'Name of the app that communicates with the external pricing source',
  }),
}).annotate({ jsonSchemaExamples: [{ active: true, appName: 'apiexamples_app_name' }] })

export type ConfigExternalPriceSourceRequest = Schema.Schema.Type<
  typeof ConfigExternalPriceSourceRequestSchema
>

export const ItemsSchema = Schema.Array(
  Schema.Struct({
    brandId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2000000'))).annotate({
      description: 'This is the brand ID for the item',
    }),
    categoriesIds: Schema.Array(
      Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
        description: 'ID of a category that will be used to compute the price',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(['1'])))
      .annotate({ description: 'ID of the categories that will be used to compute the price' }),
    index: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          "This is the index of the item at Checkout's cart. It has to be unique in the items array",
      }),
    priceTableIds: Schema.Array(
      Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
        description: 'ID of a price table that will be used to compute the price',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(['1'])))
      .annotate({
        description:
          'IDs of the price tables that will be used to compute the price. More than one price table might be passed to the array. The final price rule might be more complex than the lowest or the highest price',
      }),
    quantity: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
      .annotate({
        description:
          'This is the amount of items that will be priced. It is possible to have a volume discount for many repeated items. Hence, the price may not be the quantity of the item multiplied by the unitary price',
      }),
    sellerId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
      description: 'This is the seller ID for the item',
    }),
    skuId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('13'))).annotate({
      description: 'This is the sku id of the item that will be priced',
    }),
  }).annotate({ description: 'Each item to be priced by Pricing Hub' }),
).annotate({ description: 'The list of items that are to be priced by Pricing Hub' })

export type Items = Schema.Schema.Type<typeof ItemsSchema>

export const GetPricesRequestObjectSchema = Schema.Struct({
  UtmCampaign: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('summer'))).annotate({
    description:
      'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
  }),
  UtmInternalCampaign: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('sale')),
  ).annotate({
    description:
      'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
  }),
  UtmMedium: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('social'))).annotate({
    description:
      'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
  }),
  UtmSource: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('facebook'))).annotate({
    description:
      'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
  }),
  email: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('customer@email.com')),
  ).annotate({
    description: "The customer's email address. If there is no value, use an empty string",
  }),
  items: ItemsSchema,
  salesChannel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))).annotate({
    description: "Represents Checkout's sales channel",
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type GetPricesRequestObject = Schema.Schema.Type<typeof GetPricesRequestObjectSchema>

export const Item1Schema = Schema.Struct({
  costPrice: Schema.Number.annotate({
    description:
      'The cost price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency.',
  }),
  index: Schema.Number.check(Schema.isInt()).annotate({
    description: "The same index referring to Checkout's cart that was passed to the API",
  }),
  listPrice: Schema.Number.annotate({
    description:
      'The list price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
  }),
  price: Schema.Number.annotate({
    description:
      'The price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
  }),
  priceTable: Schema.String.annotate({
    description: 'The price table that was used to price the item',
  }),
  priceValidUntil: Schema.String.annotate({
    description:
      'The moment up until the price is valid. After that moment, it will be necessary to call the pricing API again. The format of the string is in RFC3339',
  }),
  skuId: Schema.String.annotate({ description: 'The same skuId that was passed to the API' }),
})

export type Item1 = Schema.Schema.Type<typeof Item1Schema>

export const Response2Schema = Schema.Struct({
  items: Schema.Array(Item1Schema).annotate({
    description: 'List of items and their respective prices applied by Pricing Hub',
  }),
})

export type Response2 = Schema.Schema.Type<typeof Response2Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiPricingHubPricesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      accountName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'x-vtex-api-appkey': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
      ),
      'x-vtex-api-apptoken': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetPricesRequestObjectSchema),
  response: Schema.toStandardSchemaV1(Response2Schema),
})

export const putConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      an: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiexamples'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'x-vtex-api-appkey': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
      ),
      'x-vtex-api-apptoken': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConfigExternalPriceSourceRequestSchema),
})
