import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const accountingHandler = new Hono().get(
  '/accounting',
  describeRoute({
    description: 'Retrieves accounting activity during the queried timespan.',
    operationId: 'get-accounting',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z
                  .array(
                    z.object({
                      fees: z
                        .object({
                          box: z.float32().meta({ description: '' }).exactOptional(),
                          envelope: z.float32().meta({ description: '' }).exactOptional(),
                          fulfillment: z.float32().meta({ description: '' }).exactOptional(),
                          insert: z.float32().meta({ description: '' }).exactOptional(),
                          kitting: z.float32().meta({ description: '' }).exactOptional(),
                          picking: z.float32().meta({ description: '' }).exactOptional(),
                          postage: z.float32().meta({ description: '' }).exactOptional(),
                          print: z.float32().meta({ description: '' }).exactOptional(),
                          total: z.float32().meta({ description: '' }).exactOptional(),
                        })
                        .exactOptional(),
                      itemCount: z
                        .int()
                        .meta({ description: 'Total number of items accounted for' })
                        .exactOptional(),
                      items: z
                        .array(
                          z.object({
                            id: z.int().min(1).exactOptional(),
                            name: z.string().exactOptional(),
                            quantity: z.int().min(1).exactOptional(),
                            wmsItemId: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      merchant: z
                        .object({
                          id: z.int().meta({ description: '' }).exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Name of the merchant' })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      order: z
                        .object({
                          id: z.int().meta({ description: 'FDC order id' }).exactOptional(),
                          invoiceDate: z.iso
                            .date()
                            .meta({
                              description: 'Date of the order when it was recorded by accounting.',
                            })
                            .exactOptional(),
                          merchantOrderId: z
                            .int()
                            .meta({ description: 'Merchant order id' })
                            .exactOptional(),
                          recordedDate: z.iso
                            .date()
                            .meta({
                              description: 'Date of the order when it was initially received.',
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      warehouse: z
                        .object({
                          id: z.int().meta({ description: '' }).exactOptional(),
                          shortName: z
                            .string()
                            .meta({ description: 'Name of the merchant' })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                meta: z
                  .object({
                    pagination: z
                      .object({
                        count: z
                          .int()
                          .meta({
                            description:
                              'Count of records returned in response, this will be equal to or less then the limit parameter',
                          })
                          .exactOptional(),
                        currentPage: z
                          .int()
                          .meta({
                            description:
                              'Current page of the response, this will match the page parameter',
                          })
                          .exactOptional(),
                        total: z
                          .int()
                          .meta({ description: 'Total number of records available to request' })
                          .exactOptional(),
                        totalPages: z
                          .int()
                          .meta({ description: 'Total number of pages available to request' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Accounting',
      },
    },
    security: [{ fdcAuth: ['oms'] }],
    summary: 'List Order Accounting',
    tags: ['Accounting'],
  }),
  validator(
    'query',
    z.object({
      fromDate: z.string(),
      toDate: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(80)
        .exactOptional(),
      warehouseIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      orderIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      hydrate: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('items')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
