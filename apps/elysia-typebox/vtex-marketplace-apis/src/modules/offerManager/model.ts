import { t, type UnwrapSchema } from 'elysia'
import { Sku2Schema } from '../../components/schemas'

export const OfferManagerModel = {
  GetofferslistQuery: t.Object({
    sort: t.Optional(t.String({ example: 'availability,desc' })),
    rows: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 21 })),
    fq: t.Optional(t.String({ example: 'skuId:172' })),
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  GetofferslistHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetofferslistResponse200: t.Array(
    t.Object(
      {
        BrandId: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
          default: 2004291,
        }),
        CategoryId: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
          default: 1563,
        }),
        LastModified: t.String({
          description: 'Last date the offer was modified.',
          default: '2021-05-06T21:37:24.262529',
        }),
        ProductId: t.String({
          description:
            "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
          default: '941947',
        }),
        ProductName: t.String({
          description: "Name of the offer's product.",
          default: 'Name of the Product - 123',
        }),
        Skus: t.Array(Sku2Schema, { description: 'Array of SKUs in the offer.' }),
      },
      { title: 'getMatchedOffersResponse' },
    ),
  ),
  GetProductoffersParams: t.Object({ productId: t.String({ default: '123456' }) }),
  GetProductoffersQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  GetProductoffersHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSKUoffersParams: t.Object({
    productId: t.String({ default: '123456' }),
    skuId: t.String({ default: '1234' }),
  }),
  GetSKUoffersQuery: t.Object({
    accountName: t.String({ default: 'apiexamples' }),
    environment: t.String({ default: 'vtexcommercestable' }),
  }),
  GetSKUoffersHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type OfferManagerModel = {
  [k in keyof typeof OfferManagerModel]: UnwrapSchema<(typeof OfferManagerModel)[k]>
}
