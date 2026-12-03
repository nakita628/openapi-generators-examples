import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    describeRoute({
      description: 'Retrieve many orders at once',
      operationId: 'get-orders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .xor([
                    Paths1ordersPostResponses201ContentApplication1jsonSchema,
                    z
                      .intersection(
                        Paths1ordersPostResponses201ContentApplication1jsonSchema,
                        z.object({
                          integrator: z.string().meta({ description: '' }).exactOptional(),
                          lineItems: z
                            .array(
                              z
                                .object({
                                  id: z.int().exactOptional(),
                                  inventoryDetails: z
                                    .array(
                                      z.object({
                                        expirationDate: z.iso.date().exactOptional(),
                                        lotNum: z.string().exactOptional(),
                                        quantity: z.int().exactOptional(),
                                        serialNum: z.string().exactOptional(),
                                      }),
                                    )
                                    .exactOptional(),
                                  lineDetails: z
                                    .object({
                                      description: z.string().exactOptional(),
                                      externalSku: z.string().exactOptional(),
                                      id: z.int().exactOptional(),
                                      name: z.string().exactOptional(),
                                      totalQuantity: z.int().exactOptional(),
                                    })
                                    .exactOptional(),
                                  requestedSkuData: z
                                    .object({
                                      declaredValue: z
                                        .string()
                                        .regex(/^[0-9.]+$/)
                                        .exactOptional(),
                                      id: z.int().exactOptional(),
                                      quantity: z.int().exactOptional(),
                                      sku: z.string().exactOptional(),
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: '' }),
                            )
                            .exactOptional(),
                          trackingNumbers: z
                            .array(
                              z.object({
                                carrier: z
                                  .object({
                                    canReprintPostage: z.boolean().exactOptional(),
                                    enabled: z.boolean().exactOptional(),
                                    id: z.int(),
                                    includePeripherals: z.boolean().exactOptional(),
                                    internalRatesOnly: z.boolean().exactOptional(),
                                    name: z.string(),
                                    requiresDimensions: z.boolean().exactOptional(),
                                    symbol: z.string(),
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Requires hydrate to be set in the request and the corresponding node will be filled.',
                      }),
                  ])
                  .meta({ description: 'Standard Order Response or a Hydrated Response' }),
              ),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'No Orders Found',
        },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'List of Orders',
      tags: ['Orders'],
    }),
    validator(
      'query',
      z.object({
        fromDate: z.string(),
        toDate: z.string(),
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
        hydrate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    describeRoute({
      description:
        "Error Notes&#58;\n* When `409 Conflict` is a 'Duplicate Order' the `context` will include the FDC `id`, see samples.\n",
      operationId: 'post-orders',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  currentStatus: z.object({
                    createdBy: z
                      .lazy(
                        () =>
                          Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                      )
                      .exactOptional(),
                    date: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'DateTime of Status Event' })
                      .exactOptional(),
                    id: z.int(),
                    reason: z
                      .string()
                      .meta({ description: 'Explanation for status' })
                      .exactOptional(),
                    status: z
                      .object({
                        actionRequiredBy: z
                          .object({
                            id: z.int().exactOptional(),
                            name: z
                              .string()
                              .meta({
                                description:
                                  'Human readable description of responsible party to resolve the issue',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Responsibility for resolving this issue' })
                          .exactOptional(),
                        code: z
                          .string()
                          .regex(/^\d{6}$/)
                          .meta({
                            description:
                              'Code, see [status codes](#section/Getting-Started/Status-Codes)',
                          }),
                        detail: z.string().exactOptional(),
                        detailCode: z.string().regex(/^\d{2}$/),
                        id: z
                          .int()
                          .meta({ description: 'Depricated, use code instead' })
                          .exactOptional(),
                        isClosed: z
                          .boolean()
                          .meta({
                            description: 'Depricated, does this status event close the order',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Depricated, use stage/state instead' })
                          .exactOptional(),
                        reason: z.string().meta({ description: 'Depricated' }).exactOptional(),
                        stage: z.object({
                          code: z.string().exactOptional(),
                          name: z.string().exactOptional(),
                        }),
                        state: z.object({
                          code: z.string().exactOptional(),
                          name: z.string().exactOptional(),
                        }),
                      })
                      .exactOptional(),
                  }),
                  departDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'DateTime order departed an FDC warehouse' })
                    .exactOptional(),
                  dispatchDate: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'DateTime order was dispatched for fulfillment by FDC' })
                    .exactOptional(),
                  id: z.int().meta({ description: 'FDC ID for this order' }),
                  merchant: z.object({
                    id: z.int(),
                    name: z.string().meta({ description: 'Merchant Company Name' }),
                  }),
                  merchantOrderId: z.string().meta({ description: 'Merchant provided ID' }),
                  merchantShippingMethod: z.string().meta({ description: 'Requested ship method' }),
                  originalConsignee: z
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
                  parentOrder: z
                    .object({
                      id: z
                        .int()
                        .meta({ description: 'Reference to parent `id` if order was grouped' })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  purchaseOrderNum: z
                    .string()
                    .meta({ description: 'Merchant provided PO#' })
                    .exactOptional(),
                  recordedOn: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'DateTime order was recorded by FDC' }),
                  trackingNumbers: z
                    .array(
                      z.object({
                        barcodeScanValue: z
                          .string()
                          .meta({
                            description: 'The computer readable alternative to the human readable',
                            deprecated: true,
                          })
                          .exactOptional(),
                        carrier: z.object({ id: z.int() }).exactOptional(),
                        value: z
                          .string()
                          .meta({
                            description:
                              'The human readable tracking number recipients (consignee) expect',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  validatedConsignee: z.lazy(
                    () =>
                      Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
                  ),
                  warehouse: z.object({ id: z.int() }).meta({ description: '' }).exactOptional(),
                }),
              ),
            },
          },
          description: 'Order Created',
        },
        '400': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema',
              },
            },
          },
          description: 'Invalid order object',
        },
        '401': { content: {}, description: 'You do not have permission to create orders' },
        '403': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema',
              },
            },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': {
              examples: {
                'duplicate-order': { value: { context: { id: 123 }, message: 'Duplicate Order' } },
              },
              schema: resolver(
                z.object({
                  context: z.array(z.object({})).exactOptional(),
                  message: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                'validation-failure': {
                  value: { context: { id: 123 }, message: 'Validation Failure' },
                },
              },
              schema: resolver(
                z.object({
                  context: z.array(z.object({})).exactOptional(),
                  message: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'Validation Failure',
        },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'New Order',
      tags: ['Orders'],
    }),
    validator(
      'json',
      z.object({
        integrator: z
          .enum([
            '1ShoppingCart',
            '3dCart',
            'AdobeBC',
            'AmazonAU',
            'AmazonEU',
            'AmazonNA',
            'BigCommerce',
            'BrandBoom',
            'BrightPearl',
            'BuyGoods',
            'Celery',
            'ChannelAdvisor',
            'Clickbank',
            'CommerceHub',
            'Custom',
            'Demandware',
            'Ebay',
            'Ecwid',
            'Etsy',
            'FoxyCart',
            'Goodsie',
            'Infusionsoft',
            'Konnektive',
            'LimeLight',
            'Linio',
            'Linnworks',
            'Magento',
            'Netsuite',
            'NewEgg',
            'Nexternal',
            'NuOrder',
            'Opencart',
            'OrderWave',
            'osCommerce1',
            'Overstock',
            'PayPal',
            'PrestaShop',
            'Pricefalls',
            'Quickbooks',
            'Rakuten',
            'Sears',
            'Sellbrite',
            'SellerCloud',
            'Shipstation',
            'Shopify',
            'Skubana',
            'SolidCommerce',
            'SparkPay',
            'SpreeCommerce',
            'spsCommerce',
            'StitchLabs',
            'StoneEdge',
            'TradeGecko',
            'UltraCart',
            'Volusion',
            'VTEX',
            'Walmart',
            'WooCommerce',
            'Yahoo',
          ])
          .meta({
            description:
              'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
          })
          .exactOptional(),
        items: z.array(
          z.object({
            declaredValue: z
              .string()
              .regex(/^[0-9.]+$/)
              .meta({
                description:
                  'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
                examples: ['129.99'],
              }),
            quantity: z.int().min(1),
            sku: z.string(),
          }),
        ),
        merchantId: z
          .int()
          .meta({
            description:
              'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
          })
          .exactOptional(),
        merchantOrderId: z.string().meta({ description: 'Unique ID provided by the merchant' }),
        notes: z.string().exactOptional(),
        recipient: z.object({
          address1: z.string().meta({ description: 'Address Line 1' }),
          address2: z.string().meta({ description: 'Address Line 2' }).exactOptional(),
          addressLocality: z.string().meta({ description: 'City' }),
          addressRegion: z.string().meta({ description: 'Province / State' }),
          companyName: z.string().exactOptional(),
          country: z
            .string()
            .meta({
              description: 'Country, for best results please provide the two character ISO code',
            }),
          email: z.string().meta({ description: 'Email, required for international shipments' }),
          firstName: z.string(),
          lastName: z.string(),
          phone: z
            .string()
            .meta({ description: 'Phone number, required for international shipments' }),
          postalCode: z.string().meta({ description: 'Postal Code / Zip' }).exactOptional(),
        }),
        shippingMethod: z
          .string()
          .meta({
            description: 'Custom for you, it will be mapped to an actual method within the OMS UI',
            examples: ['Ground'],
          }),
        warehouse: z
          .object({ id: z.int().exactOptional() })
          .meta({
            description:
              'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:id',
    describeRoute({
      description:
        'For the fastest results use the FDC provided `id` however you can use your `merchantOrderId` as the `id`.',
      operationId: 'getOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1orders/get/responses/200/content/application~1json/schema',
              },
            },
          },
          description: 'Order Found',
        },
        '404': { content: {}, description: 'Order not found' },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'Order Details',
      tags: ['Orders'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        merchantId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        hydrate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orders/:id',
    describeRoute({
      description: 'Request an order is canceled to prevent shipment.',
      operationId: 'delete-orders-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1orders/post/responses/201/content/application~1json/schema',
              },
            },
          },
          description: 'Your order was successfully canceled',
        },
        '404': { content: {}, description: 'Order not found' },
        '405': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema',
              },
            },
          },
          description: 'Could not cancel your order, perhaps it already shipped',
        },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'Cancel an Order',
      tags: ['Orders'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/ship',
    describeRoute({
      description:
        'Note, this API is used to update orders and is reserved for our shipping partners.',
      operationId: 'put-orders-id-ship',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1orders/post/responses/201/content/application~1json/schema',
              },
            },
          },
          description: 'Order Found',
        },
        '404': { content: {}, description: 'Order not found' },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'Ship an Order',
      tags: ['Partners'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        trackingNumber: z.string().meta({ description: 'Tracking number of package' }),
        weightOverride: z
          .float32()
          .meta({ description: 'Override predicted weight of package' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/status',
    describeRoute({
      description:
        'Note, this API is used to update orders and is reserved for our shipping partners.',
      operationId: 'put-orders-id-status',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1orders/post/responses/201/content/application~1json/schema',
              },
            },
          },
          description: 'Order Found',
        },
        '404': { content: {}, description: 'Order not found' },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'Update Order Status',
      tags: ['Partners'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'json',
      z.object({
        reason: z.string().meta({ description: 'Human-readable description' }),
        status: z.object({ code: z.string().regex(/^\d{6}$/) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
