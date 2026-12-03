import { t, type UnwrapSchema } from 'elysia'

export const SkuBindingModel = {
  ActivateSKUBindingParams: t.Object({
    sellerId: t.String({ example: 'vtxkfj7352' }),
    skuSellerId: t.String({ example: '71' }),
  }),
  ActivateSKUBindingHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetpagedadminQuery: t.Object({
    sellerId: t.Optional(t.String({ example: 'vtxkfj7352' })),
    skuId: t.Optional(t.String({ example: '1' })),
    sellerSkuId: t.Optional(t.String({ example: '71' })),
    isActive: t.Optional(t.Boolean({ example: true })),
    size: t.Optional(t.String({ example: '1' })),
  }),
  GetpagedadminHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetpagedadminResponse200: t.Object(
    {
      IsActive: t.Optional(t.Boolean({ description: 'Defines if the SKU binding is active.' })),
      IsPersisted: t.Optional(t.Boolean({ description: 'Defines if the seller is persisted.' })),
      IsRemoved: t.Optional(t.Boolean({ description: 'Defines if the seller is removed.' })),
      RequestedUpdateDate: t.Optional(
        t.Union([
          t.String({
            description:
              'Date when an SKU binding update was requested for the last time, in UTC format.',
          }),
          t.Null(),
        ]),
      ),
      SellerId: t.Optional(
        t.String({
          description:
            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        }),
      ),
      SellerStockKeepingUnitId: t.Optional(
        t.String({ description: "SKU ID in the seller's store." }),
      ),
      SkuSellerId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'SKU Binding ID.',
        }),
      ),
      StockKeepingUnitId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'SKU ID in the VTEX marketplace.',
        }),
      ),
      UpdateDate: t.Optional(
        t.String({
          description: 'Date when the SKU binding was updated for the last time, in UTC format.',
        }),
      ),
    },
    {
      example: [
        {
          IsActive: true,
          IsPersisted: true,
          IsRemoved: false,
          RequestedUpdateDate: null,
          SellerId: 'vtxkfj7352',
          SellerStockKeepingUnitId: '71',
          SkuSellerId: 102,
          StockKeepingUnitId: 1,
          UpdateDate: '2021-04-12T20:06:59.413Z',
        },
      ],
    },
  ),
  postSkuBindingPvtSkusellerChangenotificationBySellerIdBySellerSkuIdParams: t.Object({
    sellerId: t.String({ example: '101' }),
    sellerSkuId: t.String({ example: '1' }),
  }),
  postSkuBindingPvtSkusellerChangenotificationBySellerIdBySellerSkuIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ChangeNotificationParams: t.Object({ sellerId: t.String({ example: '10' }) }),
  ChangeNotificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeactivateSKUBindingParams: t.Object({
    sellerId: t.String({ example: 'vtxkfj7352' }),
    skuSellerId: t.String({ example: '71' }),
  }),
  DeactivateSKUBindingHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InsertSKUBindingHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InsertSKUBindingBody: t.Object({
    IsActive: t.Boolean({ description: 'Defines if the SKU binding is active.' }),
    SellerId: t.String({
      description:
        'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
    }),
    SellerStockKeepingUnitId: t.String({ description: 'SKU seller ID.' }),
    StockKeepingUnitId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'SKU ID in the marketplace.',
    }),
  }),
  GetallbySellerIdParams: t.Object({ sellerId: t.String({ example: 'vtxkfj7352' }) }),
  GetallbySellerIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetallbySellerIdResponse200: t.Array(
    t.Object(
      {
        FreightCommissionPercentage: t.Optional(
          t.Union([
            t.Number({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller.',
            }),
            t.Null(),
          ]),
        ),
        IsActive: t.Optional(t.Boolean({ description: 'Defines if the SKU binding is active.' })),
        ProductCommissionPercentage: t.Optional(
          t.Union([
            t.Number({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            }),
            t.Null(),
          ]),
        ),
        SellerId: t.Optional(
          t.String({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
        ),
        SellerStockKeepingUnitId: t.Optional(
          t.String({ description: "SKU ID in the seller's store." }),
        ),
        StockKeepingUnitId: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'SKU ID in the marketplace.',
          }),
        ),
      },
      {
        example: {
          FreightCommissionPercentage: null,
          IsActive: true,
          ProductCommissionPercentage: null,
          SellerId: 'vtxkfj7352',
          SellerStockKeepingUnitId: '24',
          StockKeepingUnitId: 121,
        },
      },
    ),
  ),
  GetpagedbySellerIdParams: t.Object({ sellerId: t.String({ example: 'vtxkfj7352' }) }),
  GetpagedbySellerIdQuery: t.Object({
    page: t.String({ example: '1' }),
    size: t.String({ example: '2' }),
  }),
  GetpagedbySellerIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetpagedbySellerIdResponse200: t.Array(
    t.Object(
      {
        FreightCommissionPercentage: t.Optional(
          t.Union([
            t.Number({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller.',
            }),
            t.Null(),
          ]),
        ),
        IsActive: t.Optional(t.Boolean({ description: 'Defines if the SKU binding is active.' })),
        ProductCommissionPercentage: t.Optional(
          t.Union([
            t.Number({
              description:
                'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
            }),
            t.Null(),
          ]),
        ),
        SellerId: t.Optional(
          t.String({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
        ),
        SellerStockKeepingUnitId: t.Optional(
          t.String({ description: "SKU ID in the seller's store." }),
        ),
        StockKeepingUnitId: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'SKU ID in the marketplace.',
          }),
        ),
      },
      {
        example: {
          FreightCommissionPercentage: null,
          IsActive: true,
          ProductCommissionPercentage: null,
          SellerId: 'vtxkfj7352',
          SellerStockKeepingUnitId: '24',
          StockKeepingUnitId: 121,
        },
      },
    ),
  ),
  DeleteSKUsellerassociationParams: t.Object({
    sellerId: t.String({ example: 'vtxkfj7352' }),
    sellerSkuId: t.String({ example: '71' }),
  }),
  DeleteSKUsellerassociationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSKUsellerParams: t.Object({
    sellerId: t.String({ example: '101' }),
    sellerSkuId: t.String({ example: '1' }),
  }),
  GetSKUsellerHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSKUsellerResponse200: t.Object(
    {
      IsActive: t.Boolean({ description: 'Defines if the SKU binding is active.' }),
      IsPersisted: t.Boolean({ description: 'Defines if the seller is persisted.' }),
      IsRemoved: t.Boolean({ description: 'Defines if the seller is removed.' }),
      RequestedUpdateDate: t.Union([
        t.String({
          description:
            'Date when an SKU binding update was requested for the last time, in UTC format.',
        }),
        t.Null(),
      ]),
      SellerId: t.String({
        description:
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      }),
      SellerStockKeepingUnitId: t.String({ description: 'SKU seller ID.' }),
      SkuSellerId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "SKU ID in the seller's store.",
      }),
      StockKeepingUnitId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'SKU ID in the VTEX marketplace.',
      }),
      UpdateDate: t.String({
        description: 'Date when the SKU binding was updated for the last time, in UTC format.',
      }),
    },
    {
      example: {
        IsActive: true,
        IsPersisted: true,
        IsRemoved: false,
        RequestedUpdateDate: null,
        SellerId: 'myseller',
        SellerStockKeepingUnitId: '502',
        SkuSellerId: 799,
        StockKeepingUnitId: 50,
        UpdateDate: '2018-10-11T04:52:42.1',
      },
    },
  ),
  BindtoanotherskuParams: t.Object({
    sellerId: t.String({ example: '101' }),
    sellerSkuId: t.String({ example: '1' }),
  }),
  BindtoanotherskuHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  BindtoanotherskuBody: t.Object({
    StockKeepingUnitId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'SKU ID in the marketplace.',
    }),
  }),
} as const

export type SkuBindingModel = {
  [k in keyof typeof SkuBindingModel]: UnwrapSchema<(typeof SkuBindingModel)[k]>
}
