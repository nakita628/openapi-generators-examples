import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getCatalogPvtSkusellersSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ skuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        Id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU Binding ID.' }),
        ),
        IsActive: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
        ),
        LastUpdateDate: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Date when the SKU binding was updated for the last time, in UTC format.',
          }),
        ),
        SalesPolicy: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({ description: 'Sales policy ID.' }),
        ),
        SellerId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
        ),
        SellerSkuId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU seller ID.' })),
        StockKeepingUnitId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'SKU ID in the VTEX marketplace.',
          }),
        ),
      }).annotate({
        description: 'Object with information about an SKU Binding.',
        jsonSchemaExamples: [
          [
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
        ],
      }),
    ).annotate({
      description: 'Array containing objects with information about each SKU Binding.',
    }),
  ),
})

export const postSkuBindingPvtSkusellerActivateSellerIdSkuSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
      skuSellerId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getSkuBindingPvtSkusellerAdminHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] })),
      skuId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
      sellerSkuId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['71'] })),
      isActive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      size: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      IsActive: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
      ),
      IsPersisted: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if the seller is persisted.' }),
      ),
      IsRemoved: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Defines if the seller is removed.' }),
      ),
      RequestedUpdateDate: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Date when an SKU binding update was requested for the last time, in UTC format.',
        }),
      ),
      SellerId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
        }),
      ),
      SellerStockKeepingUnitId: Schema.optionalKey(
        Schema.String.annotate({ description: "SKU ID in the seller's store." }),
      ),
      SkuSellerId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: 'SKU Binding ID.' }),
      ),
      StockKeepingUnitId: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'SKU ID in the VTEX marketplace.',
        }),
      ),
      UpdateDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Date when the SKU binding was updated for the last time, in UTC format.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
        sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  },
)

export const postSkuBindingPvtSkusellerChangenotificationSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ skuId: Schema.String.annotate({ jsonSchemaExamples: ['10'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
      skuSellerId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postSkuBindingPvtSkusellerInsertionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      IsActive: Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
      SellerId: Schema.String.annotate({
        description:
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      }),
      SellerStockKeepingUnitId: Schema.String.annotate({ description: 'SKU seller ID.' }),
      StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'SKU ID in the marketplace.',
      }),
    }),
  ),
})

export const getSkuBindingPvtSkusellerListBysellerIdSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        FreightCommissionPercentage: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description:
              'The percentage that must be filled in as agreed between the marketplace and the seller.',
          }),
        ),
        IsActive: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
        ),
        ProductCommissionPercentage: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description:
              'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          }),
        ),
        SellerId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
        ),
        SellerStockKeepingUnitId: Schema.optionalKey(
          Schema.String.annotate({ description: "SKU ID in the seller's store." }),
        ),
        StockKeepingUnitId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'SKU ID in the marketplace.',
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            FreightCommissionPercentage: null,
            IsActive: true,
            ProductCommissionPercentage: null,
            SellerId: 'vtxkfj7352',
            SellerStockKeepingUnitId: '24',
            StockKeepingUnitId: 121,
          },
        ],
      }),
    ),
  ),
})

export const getSkuBindingPvtSkusellerPagedSelleridSellerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
      size: Schema.String.annotate({ jsonSchemaExamples: ['2'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        FreightCommissionPercentage: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description:
              'The percentage that must be filled in as agreed between the marketplace and the seller.',
          }),
        ),
        IsActive: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
        ),
        ProductCommissionPercentage: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description:
              'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
          }),
        ),
        SellerId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          }),
        ),
        SellerStockKeepingUnitId: Schema.optionalKey(
          Schema.String.annotate({ description: "SKU ID in the seller's store." }),
        ),
        StockKeepingUnitId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'SKU ID in the marketplace.',
          }),
        ),
      }).annotate({
        jsonSchemaExamples: [
          {
            FreightCommissionPercentage: null,
            IsActive: true,
            ProductCommissionPercentage: null,
            SellerId: 'vtxkfj7352',
            SellerStockKeepingUnitId: '24',
            StockKeepingUnitId: 121,
          },
        ],
      }),
    ),
  ),
})

export const postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.annotate({ jsonSchemaExamples: ['vtxkfj7352'] }),
      sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
      sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      IsActive: Schema.Boolean.annotate({ description: 'Defines if the SKU binding is active.' }),
      IsPersisted: Schema.Boolean.annotate({ description: 'Defines if the seller is persisted.' }),
      IsRemoved: Schema.Boolean.annotate({ description: 'Defines if the seller is removed.' }),
      RequestedUpdateDate: Schema.NullOr(Schema.String).annotate({
        description:
          'Date when an SKU binding update was requested for the last time, in UTC format.',
      }),
      SellerId: Schema.String.annotate({
        description:
          'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
      }),
      SellerStockKeepingUnitId: Schema.String.annotate({ description: 'SKU seller ID.' }),
      SkuSellerId: Schema.Number.check(Schema.isInt32()).annotate({
        description: "SKU ID in the seller's store.",
      }),
      StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'SKU ID in the VTEX marketplace.',
      }),
      UpdateDate: Schema.String.annotate({
        description: 'Date when the SKU binding was updated for the last time, in UTC format.',
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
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
      ],
    }),
  ),
})

export const putSkuBindingPvtSkusellerSellerIdSellerSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellerId: Schema.String.annotate({ jsonSchemaExamples: ['101'] }),
      sellerSkuId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      StockKeepingUnitId: Schema.Number.check(Schema.isInt32()).annotate({
        description: 'SKU ID in the marketplace.',
        jsonSchemaExamples: [1],
      }),
    }),
  ),
})
