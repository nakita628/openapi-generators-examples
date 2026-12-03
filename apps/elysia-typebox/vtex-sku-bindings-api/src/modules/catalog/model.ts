import { t, type UnwrapSchema } from 'elysia'

export const CatalogModel = {
  GetbySkuIdParams: t.Object({ skuId: t.String({ example: '1' }) }),
  GetbySkuIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetbySkuIdResponse200: t.Array(
    t.Object(
      {
        Id: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'SKU Binding ID.',
          }),
        ),
        IsActive: t.Optional(t.Boolean({ description: 'Defines if the SKU binding is active.' })),
        LastUpdateDate: t.Optional(
          t.String({
            description: 'Date when the SKU binding was updated for the last time, in UTC format.',
          }),
        ),
        SalesPolicy: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Sales policy ID.',
          }),
        ),
        SellerId: t.Optional(
          t.String({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
        ),
        SellerSkuId: t.Optional(t.String({ description: 'SKU seller ID.' })),
        StockKeepingUnitId: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'SKU ID in the VTEX marketplace.',
          }),
        ),
      },
      {
        example: [
          {
            Id: 48,
            IsActive: true,
            LastUpdateDate: '2020-10-21T19:13:00.657',
            SalesPolicy: 0,
            SellerId: 'cosmetics1',
            SellerSkuId: '42',
            StockKeepingUnitId: 1,
          },
        ],
        description: 'Object with information about an SKU Binding.',
      },
    ),
    { description: 'Array containing objects with information about each SKU Binding.' },
  ),
} as const

export type CatalogModel = {
  [k in keyof typeof CatalogModel]: UnwrapSchema<(typeof CatalogModel)[k]>
}
