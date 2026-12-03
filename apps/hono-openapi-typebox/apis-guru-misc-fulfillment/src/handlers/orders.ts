import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Union(
                    [
                      Paths1ordersPostResponses201ContentApplication1jsonSchema,
                      Type.Intersect(
                        [
                          Paths1ordersPostResponses201ContentApplication1jsonSchema,
                          Type.Object({
                            integrator: Type.Optional(Type.String({ description: '' })),
                            lineItems: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    id: Type.Optional(Type.Integer()),
                                    inventoryDetails: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          expirationDate: Type.Optional(
                                            Type.String({ format: 'date' }),
                                          ),
                                          lotNum: Type.Optional(Type.String()),
                                          quantity: Type.Optional(Type.Integer()),
                                          serialNum: Type.Optional(Type.String()),
                                        }),
                                      ),
                                    ),
                                    lineDetails: Type.Optional(
                                      Type.Object({
                                        description: Type.Optional(Type.String()),
                                        externalSku: Type.Optional(Type.String()),
                                        id: Type.Optional(Type.Integer()),
                                        name: Type.Optional(Type.String()),
                                        totalQuantity: Type.Optional(Type.Integer()),
                                      }),
                                    ),
                                    requestedSkuData: Type.Optional(
                                      Type.Object({
                                        declaredValue: Type.Optional(
                                          Type.String({ pattern: '^[0-9.]+$' }),
                                        ),
                                        id: Type.Optional(Type.Integer()),
                                        quantity: Type.Optional(Type.Integer()),
                                        sku: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  },
                                  { description: '' },
                                ),
                              ),
                            ),
                            trackingNumbers: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  carrier: Type.Optional(
                                    Type.Object({
                                      canReprintPostage: Type.Optional(Type.Boolean()),
                                      enabled: Type.Optional(Type.Boolean()),
                                      id: Type.Integer(),
                                      includePeripherals: Type.Optional(Type.Boolean()),
                                      internalRatesOnly: Type.Optional(Type.Boolean()),
                                      name: Type.String(),
                                      requiresDimensions: Type.Optional(Type.Boolean()),
                                      symbol: Type.String(),
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ],
                        {
                          description:
                            'Requires hydrate to be set in the request and the corresponding node will be filled.',
                        },
                      ),
                    ],
                    { description: 'Standard Order Response or a Hydrated Response' },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          fromDate: Type.String(),
          toDate: Type.String(),
          merchantIds: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          warehouseIds: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '80' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          hydrate: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('integrator'),
                Type.Literal('lineItems'),
                Type.Literal('trackingNumbers.carrier'),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    currentStatus: Type.Object({
                      createdBy: Type.Optional(
                        Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                      ),
                      date: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'DateTime of Status Event',
                        }),
                      ),
                      id: Type.Integer(),
                      reason: Type.Optional(Type.String({ description: 'Explanation for status' })),
                      status: Type.Optional(
                        Type.Object({
                          actionRequiredBy: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(Type.Integer()),
                                name: Type.Optional(
                                  Type.String({
                                    description:
                                      'Human readable description of responsible party to resolve the issue',
                                  }),
                                ),
                              },
                              { description: 'Responsibility for resolving this issue' },
                            ),
                          ),
                          code: Type.String({
                            pattern: '^\\d{6}$',
                            description:
                              'Code, see [status codes](#section/Getting-Started/Status-Codes)',
                          }),
                          detail: Type.Optional(Type.String()),
                          detailCode: Type.String({ pattern: '^\\d{2}$' }),
                          id: Type.Optional(
                            Type.Integer({ description: 'Depricated, use code instead' }),
                          ),
                          isClosed: Type.Optional(
                            Type.Boolean({
                              description: 'Depricated, does this status event close the order',
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'Depricated, use stage/state instead' }),
                          ),
                          reason: Type.Optional(Type.String({ description: 'Depricated' })),
                          stage: Type.Object({
                            code: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                          }),
                          state: Type.Object({
                            code: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                          }),
                        }),
                      ),
                    }),
                    departDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'DateTime order departed an FDC warehouse',
                      }),
                    ),
                    dispatchDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'DateTime order was dispatched for fulfillment by FDC',
                      }),
                    ),
                    id: Type.Integer({ description: 'FDC ID for this order' }),
                    merchant: Type.Object({
                      id: Type.Integer(),
                      name: Type.String({ description: 'Merchant Company Name' }),
                    }),
                    merchantOrderId: Type.String({ description: 'Merchant provided ID' }),
                    merchantShippingMethod: Type.String({ description: 'Requested ship method' }),
                    originalConsignee: Type.Object(
                      {
                        address1: Type.String(),
                        address2: Type.Optional(Type.String()),
                        addressLocality: Type.String({ description: 'City' }),
                        addressRegion: Type.String({ description: 'Province / State' }),
                        companyName: Type.Optional(Type.String()),
                        country: Type.String({
                          description: 'Ideally provide the two character ISO code',
                        }),
                        email: Type.Optional(Type.String()),
                        firstName: Type.String(),
                        id: Type.Integer(),
                        iso: Type.Optional(
                          Type.Object({
                            id: Type.Optional(Type.Integer()),
                            iso2: Type.Optional(
                              Type.String({
                                pattern: '[A-Z]{2}',
                                description: 'Two character ISO code',
                              }),
                            ),
                            name: Type.Optional(Type.String({ description: 'Country Name' })),
                          }),
                        ),
                        lastName: Type.String(),
                        phone: Type.Optional(Type.String()),
                        postalCode: Type.String({ description: 'Postal Code / Zip' }),
                        updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
                        updatedBy: Type.Optional(
                          Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                        ),
                      },
                      { description: '' },
                    ),
                    parentOrder: Type.Optional(
                      Type.Object({
                        id: Type.Optional(
                          Type.Integer({
                            description: 'Reference to parent `id` if order was grouped',
                          }),
                        ),
                      }),
                    ),
                    purchaseOrderNum: Type.Optional(
                      Type.String({ description: 'Merchant provided PO#' }),
                    ),
                    recordedOn: Type.String({
                      format: 'date-time',
                      description: 'DateTime order was recorded by FDC',
                    }),
                    trackingNumbers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          barcodeScanValue: Type.Optional(
                            Type.String({
                              description:
                                'The computer readable alternative to the human readable',
                              deprecated: true,
                            }),
                          ),
                          carrier: Type.Optional(Type.Object({ id: Type.Integer() })),
                          value: Type.Optional(
                            Type.String({
                              description:
                                'The human readable tracking number recipients (consignee) expect',
                            }),
                          ),
                        }),
                      ),
                    ),
                    validatedConsignee:
                      Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
                    warehouse: Type.Optional(
                      Type.Object({ id: Type.Integer() }, { description: '' }),
                    ),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    context: Type.Optional(Type.Array(Type.Object({}))),
                    message: Type.Optional(Type.String()),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    context: Type.Optional(Type.Array(Type.Object({}))),
                    message: Type.Optional(Type.String()),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          integrator: Type.Optional(
            Type.Union(
              [
                Type.Literal('1ShoppingCart'),
                Type.Literal('3dCart'),
                Type.Literal('AdobeBC'),
                Type.Literal('AmazonAU'),
                Type.Literal('AmazonEU'),
                Type.Literal('AmazonNA'),
                Type.Literal('BigCommerce'),
                Type.Literal('BrandBoom'),
                Type.Literal('BrightPearl'),
                Type.Literal('BuyGoods'),
                Type.Literal('Celery'),
                Type.Literal('ChannelAdvisor'),
                Type.Literal('Clickbank'),
                Type.Literal('CommerceHub'),
                Type.Literal('Custom'),
                Type.Literal('Demandware'),
                Type.Literal('Ebay'),
                Type.Literal('Ecwid'),
                Type.Literal('Etsy'),
                Type.Literal('FoxyCart'),
                Type.Literal('Goodsie'),
                Type.Literal('Infusionsoft'),
                Type.Literal('Konnektive'),
                Type.Literal('LimeLight'),
                Type.Literal('Linio'),
                Type.Literal('Linnworks'),
                Type.Literal('Magento'),
                Type.Literal('Netsuite'),
                Type.Literal('NewEgg'),
                Type.Literal('Nexternal'),
                Type.Literal('NuOrder'),
                Type.Literal('Opencart'),
                Type.Literal('OrderWave'),
                Type.Literal('osCommerce1'),
                Type.Literal('Overstock'),
                Type.Literal('PayPal'),
                Type.Literal('PrestaShop'),
                Type.Literal('Pricefalls'),
                Type.Literal('Quickbooks'),
                Type.Literal('Rakuten'),
                Type.Literal('Sears'),
                Type.Literal('Sellbrite'),
                Type.Literal('SellerCloud'),
                Type.Literal('Shipstation'),
                Type.Literal('Shopify'),
                Type.Literal('Skubana'),
                Type.Literal('SolidCommerce'),
                Type.Literal('SparkPay'),
                Type.Literal('SpreeCommerce'),
                Type.Literal('spsCommerce'),
                Type.Literal('StitchLabs'),
                Type.Literal('StoneEdge'),
                Type.Literal('TradeGecko'),
                Type.Literal('UltraCart'),
                Type.Literal('Volusion'),
                Type.Literal('VTEX'),
                Type.Literal('Walmart'),
                Type.Literal('WooCommerce'),
                Type.Literal('Yahoo'),
              ],
              {
                description:
                  'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
              },
            ),
          ),
          items: Type.Array(
            Type.Object({
              declaredValue: Type.String({
                pattern: '^[0-9.]+$',
                description:
                  'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
                examples: ['129.99'],
              }),
              quantity: Type.Integer({ minimum: 1 }),
              sku: Type.String(),
            }),
          ),
          merchantId: Type.Optional(
            Type.Integer({
              description:
                'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
            }),
          ),
          merchantOrderId: Type.String({ description: 'Unique ID provided by the merchant' }),
          notes: Type.Optional(Type.String()),
          recipient: Type.Object({
            address1: Type.String({ description: 'Address Line 1' }),
            address2: Type.Optional(Type.String({ description: 'Address Line 2' })),
            addressLocality: Type.String({ description: 'City' }),
            addressRegion: Type.String({ description: 'Province / State' }),
            companyName: Type.Optional(Type.String()),
            country: Type.String({
              description: 'Country, for best results please provide the two character ISO code',
            }),
            email: Type.String({ description: 'Email, required for international shipments' }),
            firstName: Type.String(),
            lastName: Type.String(),
            phone: Type.String({
              description: 'Phone number, required for international shipments',
            }),
            postalCode: Type.Optional(Type.String({ description: 'Postal Code / Zip' })),
          }),
          shippingMethod: Type.String({
            description: 'Custom for you, it will be mapped to an actual method within the OMS UI',
            examples: ['Ground'],
          }),
          warehouse: Type.Optional(
            Type.Object(
              { id: Type.Optional(Type.Integer()) },
              {
                description:
                  'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
              },
            ),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          merchantId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          hydrate: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('integrator'),
                Type.Literal('lineItems'),
                Type.Literal('trackingNumbers.carrier'),
              ]),
            ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          trackingNumber: Type.String({ description: 'Tracking number of package' }),
          weightOverride: Type.Optional(
            Type.Number({ description: 'Override predicted weight of package' }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          reason: Type.String({ description: 'Human-readable description' }),
          status: Type.Object({ code: Type.String({ pattern: '^\\d{6}$' }) }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
