import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.union([
                    Paths1ordersPostResponses201ContentApplication1jsonSchema,
                    v.pipe(
                      v.intersect([
                        Paths1ordersPostResponses201ContentApplication1jsonSchema,
                        v.partial(
                          v.object({
                            integrator: v.pipe(v.string(), v.description('')),
                            lineItems: v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    id: v.pipe(v.number(), v.integer()),
                                    inventoryDetails: v.array(
                                      v.partial(
                                        v.object({
                                          expirationDate: v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                            ),
                                          ),
                                          lotNum: v.string(),
                                          quantity: v.pipe(v.number(), v.integer()),
                                          serialNum: v.string(),
                                        }),
                                      ),
                                    ),
                                    lineDetails: v.partial(
                                      v.object({
                                        description: v.string(),
                                        externalSku: v.string(),
                                        id: v.pipe(v.number(), v.integer()),
                                        name: v.string(),
                                        totalQuantity: v.pipe(v.number(), v.integer()),
                                      }),
                                    ),
                                    requestedSkuData: v.partial(
                                      v.object({
                                        declaredValue: v.pipe(v.string(), v.regex(/^[0-9.]+$/)),
                                        id: v.pipe(v.number(), v.integer()),
                                        quantity: v.pipe(v.number(), v.integer()),
                                        sku: v.string(),
                                      }),
                                    ),
                                  }),
                                ),
                                v.description(''),
                              ),
                            ),
                            trackingNumbers: v.array(
                              v.partial(
                                v.object({
                                  carrier: v.object({
                                    canReprintPostage: v.optional(v.boolean()),
                                    enabled: v.optional(v.boolean()),
                                    id: v.pipe(v.number(), v.integer()),
                                    includePeripherals: v.optional(v.boolean()),
                                    internalRatesOnly: v.optional(v.boolean()),
                                    name: v.string(),
                                    requiresDimensions: v.optional(v.boolean()),
                                    symbol: v.string(),
                                  }),
                                }),
                              ),
                            ),
                          }),
                        ),
                      ]),
                      v.description(
                        'Requires hydrate to be set in the request and the corresponding node will be filled.',
                      ),
                    ),
                  ]),
                  v.description('Standard Order Response or a Hydrated Response'),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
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
      v.object({
        fromDate: v.string(),
        toDate: v.string(),
        merchantIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        warehouseIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '80',
          ),
          v.metadata({ default: 80 }),
        ),
        hydrate: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          ),
        ),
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
                v.object({
                  currentStatus: v.object({
                    createdBy: v.optional(
                      v.lazy(
                        () =>
                          Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                      ),
                    ),
                    date: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('DateTime of Status Event'),
                      ),
                    ),
                    id: v.pipe(v.number(), v.integer()),
                    reason: v.optional(v.pipe(v.string(), v.description('Explanation for status'))),
                    status: v.optional(
                      v.object({
                        actionRequiredBy: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                id: v.pipe(v.number(), v.integer()),
                                name: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Human readable description of responsible party to resolve the issue',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Responsibility for resolving this issue'),
                          ),
                        ),
                        code: v.pipe(
                          v.pipe(v.string(), v.regex(/^\d{6}$/)),
                          v.description(
                            'Code, see [status codes](#section/Getting-Started/Status-Codes)',
                          ),
                        ),
                        detail: v.optional(v.string()),
                        detailCode: v.pipe(v.string(), v.regex(/^\d{2}$/)),
                        id: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Depricated, use code instead'),
                          ),
                        ),
                        isClosed: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Depricated, does this status event close the order'),
                          ),
                        ),
                        name: v.optional(
                          v.pipe(v.string(), v.description('Depricated, use stage/state instead')),
                        ),
                        reason: v.optional(v.pipe(v.string(), v.description('Depricated'))),
                        stage: v.partial(v.object({ code: v.string(), name: v.string() })),
                        state: v.partial(v.object({ code: v.string(), name: v.string() })),
                      }),
                    ),
                  }),
                  departDate: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('DateTime order departed an FDC warehouse'),
                    ),
                  ),
                  dispatchDate: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('DateTime order was dispatched for fulfillment by FDC'),
                    ),
                  ),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('FDC ID for this order'),
                  ),
                  merchant: v.object({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.pipe(v.string(), v.description('Merchant Company Name')),
                  }),
                  merchantOrderId: v.pipe(v.string(), v.description('Merchant provided ID')),
                  merchantShippingMethod: v.pipe(
                    v.string(),
                    v.description('Requested ship method'),
                  ),
                  originalConsignee: v.pipe(
                    v.object({
                      address1: v.string(),
                      address2: v.optional(v.string()),
                      addressLocality: v.pipe(v.string(), v.description('City')),
                      addressRegion: v.pipe(v.string(), v.description('Province / State')),
                      companyName: v.optional(v.string()),
                      country: v.pipe(
                        v.string(),
                        v.description('Ideally provide the two character ISO code'),
                      ),
                      email: v.optional(v.string()),
                      firstName: v.string(),
                      id: v.pipe(v.number(), v.integer()),
                      iso: v.optional(
                        v.partial(
                          v.object({
                            id: v.pipe(v.number(), v.integer()),
                            iso2: v.pipe(
                              v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
                              v.description('Two character ISO code'),
                            ),
                            name: v.pipe(v.string(), v.description('Country Name')),
                          }),
                        ),
                      ),
                      lastName: v.string(),
                      phone: v.optional(v.string()),
                      postalCode: v.pipe(v.string(), v.description('Postal Code / Zip')),
                      updatedAt: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      updatedBy: v.optional(
                        v.lazy(
                          () =>
                            Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                        ),
                      ),
                    }),
                    v.description(''),
                  ),
                  parentOrder: v.optional(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Reference to parent `id` if order was grouped'),
                        ),
                      }),
                    ),
                  ),
                  purchaseOrderNum: v.optional(
                    v.pipe(v.string(), v.description('Merchant provided PO#')),
                  ),
                  recordedOn: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('DateTime order was recorded by FDC'),
                  ),
                  trackingNumbers: v.optional(
                    v.array(
                      v.partial(
                        v.object({
                          barcodeScanValue: v.pipe(
                            v.string(),
                            v.description(
                              'The computer readable alternative to the human readable',
                            ),
                            v.metadata({ deprecated: true }),
                          ),
                          carrier: v.object({ id: v.pipe(v.number(), v.integer()) }),
                          value: v.pipe(
                            v.string(),
                            v.description(
                              'The human readable tracking number recipients (consignee) expect',
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                  validatedConsignee: v.lazy(
                    () =>
                      Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
                  ),
                  warehouse: v.optional(
                    v.pipe(v.object({ id: v.pipe(v.number(), v.integer()) }), v.description('')),
                  ),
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
                v.partial(v.object({ context: v.array(v.object({})), message: v.string() })),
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
                v.partial(v.object({ context: v.array(v.object({})), message: v.string() })),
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
      v.object({
        integrator: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
            ),
          ),
        ),
        items: v.array(
          v.object({
            declaredValue: v.pipe(
              v.pipe(v.string(), v.regex(/^[0-9.]+$/)),
              v.description(
                'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
              ),
              v.metadata({ examples: ['129.99'] }),
            ),
            quantity: v.pipe(v.number(), v.integer(), v.minValue(1)),
            sku: v.string(),
          }),
        ),
        merchantId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
            ),
          ),
        ),
        merchantOrderId: v.pipe(v.string(), v.description('Unique ID provided by the merchant')),
        notes: v.optional(v.string()),
        recipient: v.object({
          address1: v.pipe(v.string(), v.description('Address Line 1')),
          address2: v.optional(v.pipe(v.string(), v.description('Address Line 2'))),
          addressLocality: v.pipe(v.string(), v.description('City')),
          addressRegion: v.pipe(v.string(), v.description('Province / State')),
          companyName: v.optional(v.string()),
          country: v.pipe(
            v.string(),
            v.description('Country, for best results please provide the two character ISO code'),
          ),
          email: v.pipe(v.string(), v.description('Email, required for international shipments')),
          firstName: v.string(),
          lastName: v.string(),
          phone: v.pipe(
            v.string(),
            v.description('Phone number, required for international shipments'),
          ),
          postalCode: v.optional(v.pipe(v.string(), v.description('Postal Code / Zip'))),
        }),
        shippingMethod: v.pipe(
          v.string(),
          v.description('Custom for you, it will be mapped to an actual method within the OMS UI'),
          v.metadata({ examples: ['Ground'] }),
        ),
        warehouse: v.optional(
          v.pipe(
            v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
            v.description(
              'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
            ),
          ),
        ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          merchantId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          hydrate: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        trackingNumber: v.pipe(v.string(), v.description('Tracking number of package')),
        weightOverride: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Override predicted weight of package'),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        reason: v.pipe(v.string(), v.description('Human-readable description')),
        status: v.object({ code: v.pipe(v.string(), v.regex(/^\d{6}$/)) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
