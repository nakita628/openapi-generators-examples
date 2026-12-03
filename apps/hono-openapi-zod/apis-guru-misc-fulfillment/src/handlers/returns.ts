import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const returnsHandler = new Hono()
  .get(
    '/returns',
    describeRoute({
      description:
        'Retrieves summary return activity during the queried timespan. Although return knowledge can be learned from `GET /orders/{id}` it can take an unknown amount of time for an order that is refused or undeliverable to return to an FDC facility. Instead we recommend regularly querying this API.',
      operationId: 'get-returns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z
                    .array(
                      z.object({
                        comments: z.string().nullable().exactOptional(),
                        createdAt: z.iso.datetime({ offset: true }),
                        createdBy: z.lazy(
                          () =>
                            Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                        ),
                        id: z.int(),
                        order: z
                          .object({
                            id: z.int().exactOptional(),
                            merchantId: z.int().exactOptional(),
                            merchantOrderId: z.string().exactOptional(),
                          })
                          .nullable()
                          .exactOptional(),
                        reason: z.object({ id: z.int(), title: z.string() }),
                        returnedBy: z.string().exactOptional(),
                        rmaItems: z
                          .array(
                            z.object({
                              comments: z.string().nullable().exactOptional(),
                              id: z.int().exactOptional(),
                              item: z
                                .object({
                                  id: z.int().exactOptional(),
                                  sku: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              nonRestockedReason: z
                                .object({
                                  id: z.int().exactOptional(),
                                  title: z.string().exactOptional(),
                                })
                                .nullable()
                                .exactOptional(),
                              quantityExpected: z.int().nullable().exactOptional(),
                              quantityRestocked: z.int().exactOptional(),
                              quantityReturned: z.int().exactOptional(),
                              quantityShipped: z.int().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        rmaNumber: z.string().nullable().exactOptional(),
                        status: z.object({ id: z.int(), title: z.string() }),
                        updatedAt: z.iso.datetime({ offset: true }),
                        updatedBy: z.object({ id: z.int() }),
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
          description: 'Returns',
        },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'List Returns',
      tags: ['Returns'],
    }),
    validator(
      'query',
      z.object({
        fromDate: z.string(),
        toDate: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(80)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/returns',
    describeRoute({
      description: 'Inform FDC of an expected return.',
      operationId: 'put-returns',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  items: z.array(
                    z.object({
                      quantityExpected: z
                        .int()
                        .min(1)
                        .meta({ examples: [1] }),
                      sku: z.string(),
                    }),
                  ),
                  merchantOrderId: z.string().exactOptional(),
                  recipient: z
                    .object({
                      address1: z.string(),
                      address2: z.string().exactOptional(),
                      addressLocality: z.string().meta({ description: 'City' }),
                      addressRegion: z.string().meta({ description: 'Province / State' }),
                      companyName: z.string().exactOptional(),
                      country: z
                        .string()
                        .meta({ description: 'Ideally provide the two character ISO code' }),
                      email: z.string().exactOptional(),
                      firstName: z.string(),
                      id: z.int(),
                      iso: z
                        .object({
                          id: z.int().exactOptional(),
                          iso2: z
                            .string()
                            .regex(/[A-Z]{2}/)
                            .meta({ description: 'Two character ISO code' })
                            .exactOptional(),
                          name: z.string().meta({ description: 'Country Name' }).exactOptional(),
                        })
                        .exactOptional(),
                      lastName: z.string(),
                      phone: z.string().exactOptional(),
                      postalCode: z.string().meta({ description: 'Postal Code / Zip' }),
                      updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
                      updatedBy: z
                        .lazy(
                          () =>
                            Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                        )
                        .exactOptional(),
                    })
                    .meta({ description: '' }),
                  rmaNumber: z.string(),
                }),
              ),
            },
          },
          description: 'RMA Created',
        },
        '202': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1returns/put/responses/201/content/application~1json/schema',
              },
            },
          },
          description: 'RMA Updated',
        },
        '404': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema',
              },
            },
          },
          description: 'A Component of Your Request Was Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1returns/put/responses/201/content/application~1json/schema',
              },
            },
          },
          description: 'RMA Already Processed',
        },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'Inform us of an RMA',
      tags: ['Returns'],
    }),
    validator(
      'json',
      z.object({
        items: z.array(
          z.object({
            quantityExpected: z
              .int()
              .min(1)
              .meta({ examples: [1] }),
            sku: z.string(),
          }),
        ),
        merchantOrderId: z.string().exactOptional(),
        recipient: z.lazy(
          () => Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
        ),
        rmaNumber: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
