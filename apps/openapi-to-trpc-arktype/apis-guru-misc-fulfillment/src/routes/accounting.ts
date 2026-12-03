import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const accountingRouter = t.router({
  getAccounting: t.procedure
    .input(
      type({
        fromDate: 'string',
        toDate: 'string',
        'page?': 'number.integer >= 1',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'warehouseIds?': 'number.integer[]',
        'orderIds?': 'number.integer[]',
        hydrate: "'items'[]",
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'fees?': type({
              'box?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(''),
              'envelope?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(''),
              'fulfillment?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(''),
              'insert?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(''),
              'kitting?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(''),
              'picking?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(''),
              'postage?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(''),
              'print?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(''),
              'total?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe(''),
            }),
            'itemCount?': type('number.integer').describe('Total number of items accounted for'),
            'items?': type(
              type({
                'id?': 'number.integer >= 1',
                'name?': 'string',
                'quantity?': 'number.integer >= 1',
                'wmsItemId?': 'string',
              }),
            ).array(),
            'merchant?': type({
              'id?': type('number.integer').describe(''),
              'name?': type('string').describe('Name of the merchant'),
            }),
            'order?': type({
              'id?': type('number.integer').describe('FDC order id'),
              'invoiceDate?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('Date of the order when it was recorded by accounting.'),
              'merchantOrderId?': type('number.integer').describe('Merchant order id'),
              'recordedDate?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ).describe('Date of the order when it was initially received.'),
            }),
            'warehouse?': type({
              'id?': type('number.integer').describe(''),
              'shortName?': type('string').describe('Name of the merchant'),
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
