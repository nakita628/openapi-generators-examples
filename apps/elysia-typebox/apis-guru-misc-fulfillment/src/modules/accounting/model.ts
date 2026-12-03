import { t, type UnwrapSchema } from 'elysia'

export const AccountingModel = {
  getAccountingQuery: t.Object({
    fromDate: t.String(),
    toDate: t.String(),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 80 })),
    warehouseIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    orderIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    hydrate: t.Array(t.Literal('items')),
  }),
  getAccountingResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object(
            {
              fees: t.Optional(
                t.Object({
                  box: t.Optional(t.Number({ format: 'float', description: '' })),
                  envelope: t.Optional(t.Number({ format: 'float', description: '' })),
                  fulfillment: t.Optional(t.Number({ format: 'float', description: '' })),
                  insert: t.Optional(t.Number({ format: 'float', description: '' })),
                  kitting: t.Optional(t.Number({ format: 'float', description: '' })),
                  picking: t.Optional(t.Number({ format: 'float', description: '' })),
                  postage: t.Optional(t.Number({ format: 'float', description: '' })),
                  print: t.Optional(t.Number({ format: 'float', description: '' })),
                  total: t.Optional(t.Number({ format: 'float', description: '' })),
                }),
              ),
              itemCount: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Total number of items accounted for',
                }),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
                    name: t.Optional(t.String()),
                    quantity: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
                    wmsItemId: t.Optional(t.String()),
                  }),
                ),
              ),
              merchant: t.Optional(
                t.Object({
                  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
                  name: t.Optional(t.String({ description: 'Name of the merchant' })),
                }),
              ),
              order: t.Optional(
                t.Object({
                  id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'FDC order id' }),
                  ),
                  invoiceDate: t.Optional(
                    t.Date({
                      description: 'Date of the order when it was recorded by accounting.',
                    }),
                  ),
                  merchantOrderId: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'Merchant order id' }),
                  ),
                  recordedDate: t.Optional(
                    t.Date({ description: 'Date of the order when it was initially received.' }),
                  ),
                }),
              ),
              warehouse: t.Optional(
                t.Object({
                  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: '' })),
                  shortName: t.Optional(t.String({ description: 'Name of the merchant' })),
                }),
              ),
            },
            { title: 'Accounting.v2' },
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
    { title: 'AccountingArray.v2' },
  ),
} as const

export type AccountingModel = {
  [k in keyof typeof AccountingModel]: UnwrapSchema<(typeof AccountingModel)[k]>
}
