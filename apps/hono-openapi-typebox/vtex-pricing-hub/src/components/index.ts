import { Type, type Static } from 'typebox'

export const ConfigExternalPriceSourceRequestSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description:
          'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
        default: false,
      }),
    ),
    appName: Type.String({
      description: 'Name of the app that communicates with the external pricing source',
    }),
  },
  {
    ref: 'ConfigExternalPriceSourceRequest',
    examples: [{ active: true, appName: 'apiexamples_app_name' }],
  },
)

export type ConfigExternalPriceSourceRequest = Static<typeof ConfigExternalPriceSourceRequestSchema>

export const ItemsSchema = Type.Array(
  Type.Object(
    {
      brandId: Type.Optional(
        Type.String({ description: 'This is the brand ID for the item', default: '2000000' }),
      ),
      categoriesIds: Type.Optional(
        Type.Array(
          Type.Optional(
            Type.String({
              description: 'ID of a category that will be used to compute the price',
              default: '1',
            }),
          ),
          {
            description: 'ID of the categories that will be used to compute the price',
            default: ['1'],
          },
        ),
      ),
      index: Type.Optional(
        Type.Integer({
          description:
            "This is the index of the item at Checkout's cart. It has to be unique in the items array",
          default: 0,
        }),
      ),
      priceTableIds: Type.Optional(
        Type.Array(
          Type.Optional(
            Type.String({
              description: 'ID of a price table that will be used to compute the price',
              default: '1',
            }),
          ),
          {
            description:
              'IDs of the price tables that will be used to compute the price. More than one price table might be passed to the array. The final price rule might be more complex than the lowest or the highest price',
            default: ['1'],
          },
        ),
      ),
      quantity: Type.Optional(
        Type.Integer({
          description:
            'This is the amount of items that will be priced. It is possible to have a volume discount for many repeated items. Hence, the price may not be the quantity of the item multiplied by the unitary price',
          default: 1,
        }),
      ),
      sellerId: Type.Optional(
        Type.String({ description: 'This is the seller ID for the item', default: '1' }),
      ),
      skuId: Type.Optional(
        Type.String({
          description: 'This is the sku id of the item that will be priced',
          default: '13',
        }),
      ),
    },
    { description: 'Each item to be priced by Pricing Hub' },
  ),
  { ref: 'items', description: 'The list of items that are to be priced by Pricing Hub' },
)

export type Items = Static<typeof ItemsSchema>

export const GetPricesRequestObjectSchema = Type.Object(
  {
    UtmCampaign: Type.Optional(
      Type.String({
        description:
          'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
        default: 'summer',
      }),
    ),
    UtmInternalCampaign: Type.Optional(
      Type.String({
        description:
          'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
        default: 'sale',
      }),
    ),
    UtmMedium: Type.Optional(
      Type.String({
        description:
          'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
        default: 'social',
      }),
    ),
    UtmSource: Type.Optional(
      Type.String({
        description:
          'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
        default: 'facebook',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: "The customer's email address. If there is no value, use an empty string",
        default: 'customer@email.com',
      }),
    ),
    items: ItemsSchema,
    salesChannel: Type.Optional(
      Type.String({ description: "Represents Checkout's sales channel", default: '1' }),
    ),
  },
  {
    ref: 'GetPricesRequestObject',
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
  },
)

export type GetPricesRequestObject = Static<typeof GetPricesRequestObjectSchema>

export const Item1Schema = Type.Object(
  {
    costPrice: Type.Number({
      description:
        'The cost price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency.',
    }),
    index: Type.Integer({
      description: "The same index referring to Checkout's cart that was passed to the API",
    }),
    listPrice: Type.Number({
      description:
        'The list price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
    }),
    price: Type.Number({
      description:
        'The price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
    }),
    priceTable: Type.String({ description: 'The price table that was used to price the item' }),
    priceValidUntil: Type.String({
      description:
        'The moment up until the price is valid. After that moment, it will be necessary to call the pricing API again. The format of the string is in RFC3339',
    }),
    skuId: Type.String({ description: 'The same skuId that was passed to the API' }),
  },
  { ref: 'Item1' },
)

export type Item1 = Static<typeof Item1Schema>

export const Response2Schema = Type.Object(
  {
    items: Type.Array(Item1Schema, {
      description: 'List of items and their respective prices applied by Pricing Hub',
    }),
  },
  { ref: 'response2' },
)

export type Response2 = Static<typeof Response2Schema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
