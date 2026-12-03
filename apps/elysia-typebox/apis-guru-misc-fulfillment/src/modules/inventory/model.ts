import { t, type UnwrapSchema } from 'elysia'

export const InventoryModel = {
  getInventoryQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 80 })),
    merchantIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    warehouseIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    externalSkuNames: t.Optional(t.Array(t.String())),
  }),
  getInventoryResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object(
            {
              item: t.Optional(
                t.Object(
                  {
                    id: t.Optional(
                      t.Integer({ maximum: 9007199254740991, description: 'FDC ID for this Item' }),
                    ),
                    skuReference: t.Optional(
                      t.String({ description: 'Sku reference name for this item' }),
                    ),
                  },
                  { description: 'Item this inventory data is based on' },
                ),
              ),
              merchant: t.Optional(
                t.Object(
                  { name: t.Optional(t.String({ description: 'Merchants name for this item' })) },
                  { description: 'Merchant that owns this item' },
                ),
              ),
              quantity: t.Optional(
                t.Object({
                  total: t.Optional(
                    t.Object({
                      availableToPromise: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of items that are available to be used in an order',
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            },
            { title: 'ItemInventory.v2' },
          ),
        ),
      ),
      meta: t.Optional(
        t.Object({
          pagination: t.Optional(
            t.Object(
              {
                count: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Count of records returned in response, this will be equal to or less then the limit parameter',
                  }),
                ),
                currentPage: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Current page of the response, this will match the page parameter',
                  }),
                ),
                total: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total number of records available to request',
                  }),
                ),
                totalPages: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total number of pages available to request',
                  }),
                ),
              },
              { title: 'Pagination.v2' },
            ),
          ),
        }),
      ),
    },
    { title: 'ItemInventoryArray.v2' },
  ),
  getInventoryResponse400: t.Unknown(),
  getInventoryResponse401: t.Unknown(),
  getInventoryResponse403: t.Unknown(),
  getInventoryResponse404: t.Unknown(),
} as const

export type InventoryModel = {
  [k in keyof typeof InventoryModel]: UnwrapSchema<(typeof InventoryModel)[k]>
}
