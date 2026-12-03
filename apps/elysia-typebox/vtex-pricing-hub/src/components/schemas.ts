import { t } from 'elysia'

export const ConfigExternalPriceSourceRequestSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({
        description:
          'Defines if the external price source is active (`true`) or not (`false`). If not set, the default value will be `false`.',
        default: false,
      }),
    ),
    appName: t.String({
      description: 'Name of the app that communicates with the external pricing source',
    }),
  },
  {
    example: { active: true, appName: 'apiexamples_app_name' },
    title: 'ConfigExternalPriceSourceRequest',
  },
)

export const ItemsSchema = t.Array(
  t.Object(
    {
      brandId: t.String({
        title: 'brandId',
        description: 'This is the brand ID for the item',
        default: '2000000',
      }),
      categoriesIds: t.Array(
        t.String({
          description: 'ID of a category that will be used to compute the price',
          default: '1',
        }),
        {
          title: 'categoriesIds',
          description: 'ID of the categories that will be used to compute the price',
          default: ['1'],
        },
      ),
      index: t.Integer({
        maximum: 9007199254740991,
        title: 'index',
        description:
          "This is the index of the item at Checkout's cart. It has to be unique in the items array",
        default: 0,
      }),
      priceTableIds: t.Array(
        t.String({
          description: 'ID of a price table that will be used to compute the price',
          default: '1',
        }),
        {
          title: 'priceTableIds',
          description:
            'IDs of the price tables that will be used to compute the price. More than one price table might be passed to the array. The final price rule might be more complex than the lowest or the highest price',
          default: ['1'],
        },
      ),
      quantity: t.Integer({
        maximum: 9007199254740991,
        title: 'quantity',
        description:
          'This is the amount of items that will be priced. It is possible to have a volume discount for many repeated items. Hence, the price may not be the quantity of the item multiplied by the unitary price',
        default: 1,
      }),
      sellerId: t.String({
        title: 'sellerId',
        description: 'This is the seller ID for the item',
        default: '1',
      }),
      skuId: t.String({
        title: 'skuId',
        description: 'This is the sku id of the item that will be priced',
        default: '13',
      }),
    },
    { title: '', description: 'Each item to be priced by Pricing Hub' },
  ),
  { title: 'items', description: 'The list of items that are to be priced by Pricing Hub' },
)

export const GetPricesRequestObjectSchema = t.Object(
  {
    UtmCampaign: t.Optional(
      t.String({
        description:
          'Campaign name, represented by the `utm_campaign` value in the URL that led to the order. If there is no value, use `null`',
        default: 'summer',
      }),
    ),
    UtmInternalCampaign: t.Optional(
      t.String({
        description:
          'Internal campaign name, represented by the `utmi_cp` value in the URL that led to the order. If there is no value, use `null`',
        default: 'sale',
      }),
    ),
    UtmMedium: t.Optional(
      t.String({
        description:
          'Medium that indicates what type of traffic the customer originated from, represented by the `utm_medium` value in the URL that led to the order. If there is no value, use `null`',
        default: 'social',
      }),
    ),
    UtmSource: t.Optional(
      t.String({
        description:
          'Traffic source, indicates where the traffic originated from according to the `utm_source` value in the URL that led to the order. If there is no value, use `null`',
        default: 'facebook',
      }),
    ),
    email: t.String({
      description: "The customer's email address. If there is no value, use an empty string",
      default: 'customer@email.com',
    }),
    items: ItemsSchema,
    salesChannel: t.String({ description: "Represents Checkout's sales channel", default: '1' }),
  },
  {
    example: {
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
  },
)

export const Item1Schema = t.Object(
  {
    costPrice: t.Number({
      description:
        'The cost price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency.',
    }),
    index: t.Integer({
      maximum: 9007199254740991,
      description: "The same index referring to Checkout's cart that was passed to the API",
    }),
    listPrice: t.Number({
      description:
        'The list price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
    }),
    price: t.Number({
      description:
        'The price returned by the pricing API that was used by Pricing Hub. It is measured in cents, so 5000 means 50,00 in local currency',
    }),
    priceTable: t.String({ description: 'The price table that was used to price the item' }),
    priceValidUntil: t.String({
      description:
        'The moment up until the price is valid. After that moment, it will be necessary to call the pricing API again. The format of the string is in RFC3339',
    }),
    skuId: t.String({ description: 'The same skuId that was passed to the API' }),
  },
  { title: 'Item1' },
)

export const Response2Schema = t.Object(
  {
    items: t.Array(Item1Schema, {
      description: 'List of items and their respective prices applied by Pricing Hub',
    }),
  },
  { title: 'response2' },
)
