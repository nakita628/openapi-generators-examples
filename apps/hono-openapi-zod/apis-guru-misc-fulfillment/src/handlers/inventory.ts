import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const inventoryHandler = new Hono().get(
  '/inventory',
  describeRoute({
    description:
      'Retrieve inventory for one or more items. This API requires elevated permissions, please speak to your success manager.',
    operationId: 'get-inventory',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z
                  .array(
                    z.object({
                      item: z
                        .object({
                          id: z.int().meta({ description: 'FDC ID for this Item' }).exactOptional(),
                          skuReference: z
                            .string()
                            .meta({ description: 'Sku reference name for this item' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Item this inventory data is based on' })
                        .exactOptional(),
                      merchant: z
                        .object({
                          name: z
                            .string()
                            .meta({ description: 'Merchants name for this item' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Merchant that owns this item' })
                        .exactOptional(),
                      quantity: z
                        .object({
                          total: z
                            .object({
                              availableToPromise: z
                                .int()
                                .meta({
                                  description:
                                    'Number of items that are available to be used in an order',
                                })
                                .exactOptional(),
                            })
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
        description: 'Found Inventory',
      },
      '400': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'Access Denied',
      },
      '404': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'No Inventory Found',
      },
    },
    security: [{ fdcAuth: ['oms'] }],
    summary: 'List of Item Inventories',
    tags: ['Inventory'],
  }),
  validator(
    'query',
    z.object({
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
      merchantIds: z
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
      externalSkuNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
