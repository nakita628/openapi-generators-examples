import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const inventoryRouter = t.router({
  getInventory: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'merchantIds?': 'number.integer[]',
        'warehouseIds?': 'number.integer[]',
        'externalSkuNames?': 'string[]',
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'item?': type({
              'id?': type('number.integer').describe('FDC ID for this Item'),
              'skuReference?': type('string').describe('Sku reference name for this item'),
            }).describe('Item this inventory data is based on'),
            'merchant?': type({
              'name?': type('string').describe('Merchants name for this item'),
            }).describe('Merchant that owns this item'),
            'quantity?': type({
              'total?': type({
                'availableToPromise?': type('number.integer').describe(
                  'Number of items that are available to be used in an order',
                ),
              }),
            }),
          }),
        ).array(),
        'meta?': type({
          'pagination?': type({
            'count?': type('number.integer').describe(
              'Count of records returned in response, this will be equal to or less then the limit parameter',
            ),
            'currentPage?': type('number.integer').describe(
              'Current page of the response, this will match the page parameter',
            ),
            'total?': type('number.integer').describe(
              'Total number of records available to request',
            ),
            'totalPages?': type('number.integer').describe(
              'Total number of pages available to request',
            ),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
