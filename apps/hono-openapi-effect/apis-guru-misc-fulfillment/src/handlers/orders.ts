import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Paths1ordersPostResponses201ContentApplication1jsonSchema,
                    (() => {
                      const M0 = Paths1ordersPostResponses201ContentApplication1jsonSchema
                      const M1 = Schema.Struct({
                        integrator: Schema.optionalKey(Schema.String.annotate({ description: '' })),
                        lineItems: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              inventoryDetails: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    expirationDate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                        ),
                                      ),
                                    ),
                                    lotNum: Schema.optionalKey(Schema.String),
                                    quantity: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()),
                                    ),
                                    serialNum: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                              lineDetails: Schema.optionalKey(
                                Schema.Struct({
                                  description: Schema.optionalKey(Schema.String),
                                  externalSku: Schema.optionalKey(Schema.String),
                                  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  name: Schema.optionalKey(Schema.String),
                                  totalQuantity: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()),
                                  ),
                                }),
                              ),
                              requestedSkuData: Schema.optionalKey(
                                Schema.Struct({
                                  declaredValue: Schema.optionalKey(
                                    Schema.String.check(Schema.isPattern(/^[0-9.]+$/)),
                                  ),
                                  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  sku: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            }).annotate({ description: '' }),
                          ),
                        ),
                        trackingNumbers: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              carrier: Schema.optionalKey(
                                Schema.Struct({
                                  canReprintPostage: Schema.optionalKey(Schema.Boolean),
                                  enabled: Schema.optionalKey(Schema.Boolean),
                                  id: Schema.Number.check(Schema.isInt()),
                                  includePeripherals: Schema.optionalKey(Schema.Boolean),
                                  internalRatesOnly: Schema.optionalKey(Schema.Boolean),
                                  name: Schema.String,
                                  requiresDimensions: Schema.optionalKey(Schema.Boolean),
                                  symbol: Schema.String,
                                }),
                              ),
                            }),
                          ),
                        ),
                      })
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })().annotate({
                      description:
                        'Requires hydrate to be set in the request and the corresponding node will be filled.',
                    }),
                  ]).annotate({ description: 'Standard Order Response or a Hydrated Response' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromDate: Schema.String,
          toDate: Schema.String,
          merchantIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          warehouseIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(80))),
          hydrate: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['integrator', 'lineItems', 'trackingNumbers.carrier']),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    currentStatus: Schema.Struct({
                      createdBy: Schema.optionalKey(
                        Schema.suspend(
                          () =>
                            Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                        ),
                      ),
                      date: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'DateTime of Status Event' }),
                      ),
                      id: Schema.Number.check(Schema.isInt()),
                      reason: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Explanation for status' }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Struct({
                          actionRequiredBy: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Human readable description of responsible party to resolve the issue',
                                }),
                              ),
                            }).annotate({ description: 'Responsibility for resolving this issue' }),
                          ),
                          code: Schema.String.check(Schema.isPattern(/^\d{6}$/)).annotate({
                            description:
                              'Code, see [status codes](#section/Getting-Started/Status-Codes)',
                          }),
                          detail: Schema.optionalKey(Schema.String),
                          detailCode: Schema.String.check(Schema.isPattern(/^\d{2}$/)),
                          id: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Depricated, use code instead',
                            }),
                          ),
                          isClosed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Depricated, does this status event close the order',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Depricated, use stage/state instead',
                            }),
                          ),
                          reason: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Depricated' }),
                          ),
                          stage: Schema.Struct({
                            code: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                          state: Schema.Struct({
                            code: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        }),
                      ),
                    }),
                    departDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'DateTime order departed an FDC warehouse' }),
                    ),
                    dispatchDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'DateTime order was dispatched for fulfillment by FDC',
                      }),
                    ),
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'FDC ID for this order',
                    }),
                    merchant: Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      name: Schema.String.annotate({ description: 'Merchant Company Name' }),
                    }),
                    merchantOrderId: Schema.String.annotate({
                      description: 'Merchant provided ID',
                    }),
                    merchantShippingMethod: Schema.String.annotate({
                      description: 'Requested ship method',
                    }),
                    originalConsignee: Schema.Struct({
                      address1: Schema.String,
                      address2: Schema.optionalKey(Schema.String),
                      addressLocality: Schema.String.annotate({ description: 'City' }),
                      addressRegion: Schema.String.annotate({ description: 'Province / State' }),
                      companyName: Schema.optionalKey(Schema.String),
                      country: Schema.String.annotate({
                        description: 'Ideally provide the two character ISO code',
                      }),
                      email: Schema.optionalKey(Schema.String),
                      firstName: Schema.String,
                      id: Schema.Number.check(Schema.isInt()),
                      iso: Schema.optionalKey(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          iso2: Schema.optionalKey(
                            Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
                              description: 'Two character ISO code',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Country Name' }),
                          ),
                        }),
                      ),
                      lastName: Schema.String,
                      phone: Schema.optionalKey(Schema.String),
                      postalCode: Schema.String.annotate({ description: 'Postal Code / Zip' }),
                      updatedAt: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      updatedBy: Schema.optionalKey(
                        Schema.suspend(
                          () =>
                            Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                        ),
                      ),
                    }).annotate({ description: '' }),
                    parentOrder: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Reference to parent `id` if order was grouped',
                          }),
                        ),
                      }),
                    ),
                    purchaseOrderNum: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Merchant provided PO#' }),
                    ),
                    recordedOn: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'DateTime order was recorded by FDC' }),
                    trackingNumbers: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          barcodeScanValue: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The computer readable alternative to the human readable',
                              jsonSchemaDeprecated: true,
                            }),
                          ),
                          carrier: Schema.optionalKey(
                            Schema.Struct({ id: Schema.Number.check(Schema.isInt()) }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The human readable tracking number recipients (consignee) expect',
                            }),
                          ),
                        }),
                      ),
                    ),
                    validatedConsignee: Schema.suspend(
                      () =>
                        Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
                    ),
                    warehouse: Schema.optionalKey(
                      Schema.Struct({ id: Schema.Number.check(Schema.isInt()) }).annotate({
                        description: '',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    context: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    message: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    context: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    message: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrator: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              declaredValue: Schema.String.check(Schema.isPattern(/^[0-9.]+$/)).annotate({
                description:
                  'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
                jsonSchemaExamples: ['129.99'],
              }),
              quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
              sku: Schema.String,
            }),
          ),
          merchantId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
            }),
          ),
          merchantOrderId: Schema.String.annotate({
            description: 'Unique ID provided by the merchant',
          }),
          notes: Schema.optionalKey(Schema.String),
          recipient: Schema.Struct({
            address1: Schema.String.annotate({ description: 'Address Line 1' }),
            address2: Schema.optionalKey(Schema.String.annotate({ description: 'Address Line 2' })),
            addressLocality: Schema.String.annotate({ description: 'City' }),
            addressRegion: Schema.String.annotate({ description: 'Province / State' }),
            companyName: Schema.optionalKey(Schema.String),
            country: Schema.String.annotate({
              description: 'Country, for best results please provide the two character ISO code',
            }),
            email: Schema.String.annotate({
              description: 'Email, required for international shipments',
            }),
            firstName: Schema.String,
            lastName: Schema.String,
            phone: Schema.String.annotate({
              description: 'Phone number, required for international shipments',
            }),
            postalCode: Schema.optionalKey(
              Schema.String.annotate({ description: 'Postal Code / Zip' }),
            ),
          }),
          shippingMethod: Schema.String.annotate({
            description: 'Custom for you, it will be mapped to an actual method within the OMS UI',
            jsonSchemaExamples: ['Ground'],
          }),
          warehouse: Schema.optionalKey(
            Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }).annotate(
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          hydrate: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['integrator', 'lineItems', 'trackingNumbers.carrier']),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingNumber: Schema.String.annotate({ description: 'Tracking number of package' }),
          weightOverride: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Override predicted weight of package' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ description: 'Human-readable description' }),
          status: Schema.Struct({ code: Schema.String.check(Schema.isPattern(/^\d{6}$/)) }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
