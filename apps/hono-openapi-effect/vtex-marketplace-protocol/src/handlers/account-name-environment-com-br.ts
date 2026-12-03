import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const accountNameEnvironmentComBrHandler = new Hono()
  .post(
    '/:accountName.:environment.com.br/api/fulfillment/pvt/orders',
    describeRoute({
      deprecated: false,
      description:
        "Creates fulfillment order, meaning that it is an order for the seller's side in a sale made through a marketplace. This order assumes the transaction itself has already happened on the marketplace's side and, therfore, cares only about the fulfillment side.\n\r\n\r> If you plan to integrate external orders with possible [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#) be mindful of the `isCreatedAsync` request body field. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
      operationId: 'PlaceFulfillmentOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      clientProfileData: {
                        corporateDocument: null,
                        corporateName: null,
                        corporatePhone: null,
                        document: '11417984642',
                        documentType: 'cpf',
                        email: 'fba45537f5c84d4092cf064da742fe3d@ct.vtex.com.br',
                        firstName: 'Júlio',
                        isCorporate: false,
                        lastName: 'Augusto de Oliveira',
                        phone: '395555258',
                        stateInscription: null,
                        tradeName: null,
                        userProfileId: null,
                      },
                      customData: null,
                      followUpEmail: '9762a2a9028a4b5d8eb9a8ff909d15ce@ct.vtex.com.br',
                      items: [
                        {
                          bundleItems: [],
                          comission: 0,
                          freightComission: 0,
                          id: '2',
                          isGift: false,
                          measurementUnit: 'un',
                          price: 13890,
                          priceTable: null,
                          priceTags: [],
                          quantity: 1,
                          seller: '1',
                          unitMultiplier: 1,
                        },
                      ],
                      marketplaceOrderId: '956',
                      orderId: 'MBR-956',
                      paymentData: null,
                      shippingData: {
                        address: {
                          addressId: 'Casa',
                          addressType: 'Residencial',
                          city: 'Americana',
                          complement: null,
                          country: 'BRA',
                          geoCoordinates: [],
                          neighborhood: 'Grande circo',
                          number: '31187',
                          postalCode: '98776003',
                          receiverName: 'Júlio Augusto de Oliveira',
                          reference: 'Bairro do foca / Posto de Saúde 65',
                          state: 'SP',
                          street: 'Rua da casa',
                        },
                        isFOB: false,
                        logisticsInfo: [
                          {
                            addressId: 'Casa',
                            deliveryIds: [{ dockId: '1', warehouseId: '1_1' }],
                            deliveryWindow: null,
                            itemIndex: 0,
                            lockTTL: '8d',
                            price: 1090,
                            selectedDeliveryChannel: 'delivery',
                            selectedSla: 'Correios',
                            shippingEstimate: '7d',
                          },
                        ],
                        selectedaddresses: [
                          {
                            addressId: 'Casa',
                            addressType: 'Residencial',
                            city: 'Americana',
                            complement: null,
                            country: 'BRA',
                            geoCoordinates: [],
                            neighborhood: 'Grande circo',
                            number: '31187',
                            postalCode: '98776003',
                            receiverName: 'Júlio Augusto de Oliveira',
                            reference: 'Bairro do foca / Posto de Saúde 65',
                            state: 'SP',
                            street: 'Rua da casa',
                          },
                        ],
                        trackingHints: [],
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Place fulfillment order',
      tags: ['External Marketplace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          affiliateId: Schema.String.annotate({ jsonSchemaExamples: ['MKP'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientProfileData: Schema.Struct({
            corporateDocument: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Corporate document, if the customer is a legal entity.',
                jsonSchemaExamples: ['12345678000100'],
              }),
            ),
            corporateName: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Company name, if the customer is a legal entity.',
                jsonSchemaExamples: ['company-name'],
              }),
            ),
            corporatePhone: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Corporate phone number, if the customer is a legal entity.',
                jsonSchemaExamples: ['+551100988887777'],
              }),
            ),
            document: Schema.String.annotate({
              description: 'Document informed by the customer. Validation depends on the country.',
              jsonSchemaExamples: ['123456789'],
            }),
            documentType: Schema.String.annotate({
              description: 'Type of the document informed by the customer.',
              jsonSchemaExamples: ['cpf'],
            }),
            email: Schema.String.annotate({
              description: "Customer's email address.",
              jsonSchemaExamples: ['customer@examplemail.com'],
            }),
            firstName: Schema.String.annotate({
              description: "Customer's first name.",
              jsonSchemaExamples: ['first-name'],
            }),
            isCorporate: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: '`true` if the customer is a legal entity.',
                jsonSchemaExamples: [false],
              }),
            ),
            lastName: Schema.String.annotate({
              description: "Customer's last name.",
              jsonSchemaExamples: ['last-name'],
            }),
            phone: Schema.optionalKey(
              Schema.String.annotate({
                description: "Customer's phone number.",
                jsonSchemaExamples: ['+55110988887777'],
              }),
            ),
            stateInscription: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'State inscription, if the customer is a legal entity.',
                jsonSchemaExamples: ['12345678'],
              }),
            ),
            tradeName: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Trade name, if the customer is a legal entity.',
                jsonSchemaExamples: ['trade-name'],
              }),
            ),
          }).annotate({ description: "Customer's profile information." }),
          isCreatedAsync: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
              jsonSchemaExamples: [false],
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              attachments: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Array containing information on attachments.',
                }),
              ),
              bundleItems: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Service identifier.',
                        jsonSchemaExamples: [1034],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Service name.',
                        jsonSchemaExamples: ['name-example'],
                      }),
                    ),
                    price: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Service price. The last two digits are the cents.',
                        jsonSchemaExamples: [199],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Service type.',
                        jsonSchemaExamples: ['type-example'],
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Information on services sold along with the SKU. Example: a gift package.',
                }),
              ),
              commission: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Comission.',
                  jsonSchemaExamples: [10],
                }),
              ),
              freightCommission: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Freight comission',
                  jsonSchemaExamples: [10],
                }),
              ),
              id: Schema.String.annotate({
                description: 'The SKU ID.',
                jsonSchemaExamples: ['123'],
              }),
              isGift: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Indicates whether the order is a gift.' }),
              itemAttachment: Schema.optionalKey(
                Schema.Struct({
                  content: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Content referring to the customization requested by the customer.',
                      jsonSchemaExamples: ['content-example'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Attachment name.',
                      jsonSchemaExamples: ['name-example'],
                    }),
                  ),
                }).annotate({ description: 'Item attachment.' }),
              ),
              measurementUnit: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU measurement unit.',
                  jsonSchemaExamples: ['g'],
                }),
              ),
              price: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                  jsonSchemaExamples: [2499],
                }),
              ),
              priceTags: Schema.Array(
                Schema.Struct({
                  identifier: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Price tag identifier.',
                      jsonSchemaExamples: ['1234abc-5678b-1234c'],
                    }),
                  ),
                  isPercentual: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description: '`true` if price tag value is applied through a percentage.',
                  }),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Price tag name.',
                      jsonSchemaExamples: ['discount@name-1234abc-5678b-1234c'],
                    }),
                  ),
                  rawValue: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag value.',
                      jsonSchemaExamples: [-12],
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag raw value.',
                      jsonSchemaExamples: [-1200],
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              }),
              quantity: Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'The quantity of items of this specific SKU in the cart to be simulated.',
                jsonSchemaExamples: [1],
              }),
              seller: Schema.String.annotate({
                description:
                  'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                jsonSchemaExamples: ['1'],
              }),
              unitMultiplier: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'SKU unit multiplier.',
                  jsonSchemaExamples: [1],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
          ).annotate({
            description: "Array of objects containing information on each of the order's items.",
          }),
          marketingData: Schema.optionalKey(
            Schema.Struct({
              utmCampaign: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'UTM campaign',
                  jsonSchemaExamples: ['Black friday'],
                }),
              ),
              utmMedium: Schema.optionalKey(
                Schema.String.annotate({ description: 'UTM medium.', jsonSchemaExamples: ['CPC'] }),
              ),
              utmSource: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'UTM source.',
                  jsonSchemaExamples: ['Facebook'],
                }),
              ),
              utmiCampaign: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'utmi_campaign (internal utm)',
                  jsonSchemaExamples: ['utmi_campaign-exmaple'],
                }),
              ),
              utmiPage: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'utmi_page (internal utm)',
                  jsonSchemaExamples: ['utmi_page-example'],
                }),
              ),
              utmiPart: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'utmi_part (internal utm)',
                  jsonSchemaExamples: ['utmi_part-exmaple'],
                }),
              ),
            }),
          ),
          marketplaceOrderId: Schema.String.annotate({
            description: 'ID of the order in the marketplace.',
            jsonSchemaExamples: ['123456789'],
          }),
          marketplacePaymentValue: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Value of the payment made to the marketplace.',
            jsonSchemaExamples: [100],
          }),
          marketplaceServicesEndpoint: Schema.String.annotate({
            description:
              'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
            jsonSchemaExamples: ['https://exampleseller.marketplaceservices.com'],
          }),
          openTextField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
              jsonSchemaExamples: ['open-text-example'],
            }),
          ),
          paymentData: Schema.NullOr(Schema.Struct({}))
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
            }),
          shippingData: Schema.Struct({
            address: Schema.optionalKey(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Address ID.',
                    jsonSchemaExamples: ['Home'],
                  }),
                ),
                addressType: Schema.String.annotate({
                  description:
                    'Type of address. For example, `Residential` or `Pickup`, among others.',
                  jsonSchemaExamples: ['residential'],
                }),
                city: Schema.String.annotate({
                  description: 'City of the shipping address.',
                  jsonSchemaExamples: ['Rio de Janeiro'],
                }),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address in case it applies.',
                    jsonSchemaExamples: ['3rd floor'],
                  }),
                ),
                country: Schema.String.annotate({
                  description: 'Three letter ISO code of the country of the shipping address.',
                  jsonSchemaExamples: ['BRA'],
                }),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ jsonSchemaExamples: ['00.00000'] }),
                  ).annotate({
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Neighborhood of the shipping address.',
                    jsonSchemaExamples: ['Botafogo'],
                  }),
                ),
                number: Schema.String.annotate({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                  jsonSchemaExamples: ['300'],
                }),
                postalCode: Schema.String.annotate({
                  description: 'Postal Code. Validation depends on the country.',
                  jsonSchemaExamples: ['12345000'],
                }),
                receiverName: Schema.String.annotate({
                  description: 'Name of the person who is going to receive the order.',
                  jsonSchemaExamples: ['receiver-name'],
                }),
                reference: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                    jsonSchemaExamples: ['Grey building'],
                  }),
                ),
                state: Schema.String.annotate({
                  description: 'State of the shipping address.',
                  jsonSchemaExamples: ['Rio de Janeiro'],
                }),
                street: Schema.String.annotate({
                  description: 'Street of the shipping address.',
                  jsonSchemaExamples: ['Praia de Botafogo'],
                }),
              }).annotate({ description: 'Shipping address.' }),
            ),
            logisticsInfo: Schema.Array(
              Schema.Struct({
                deliveryWindow: Schema.Struct({
                  endDateUtc: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Delivery window ending day and time in UTC.',
                      jsonSchemaExamples: ['2021-07-13T23:59:59+00:00'],
                    }),
                  ),
                  lisPrice: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ description: 'Delivery window list price.' }),
                  price: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ description: 'Delivery window price.' }),
                  startDateUtc: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Delivery window starting day and time in UTC.',
                      jsonSchemaExamples: ['2021-07-13T00:00:00+00:00'],
                    }),
                  ),
                  tax: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ description: 'Delivery window tax.' }),
                }).annotate({
                  description:
                    'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                }),
                itemIndex: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Index of the item in the `items` array, starting from 0.',
                  jsonSchemaExamples: [0],
                }),
                lockTTL: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Logistics reservation waiting time.',
                    jsonSchemaExamples: ['8d'],
                  }),
                ),
                price: Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "Shipping price for the item. Does not account for the whole order's shipping price.",
                  jsonSchemaExamples: [1099],
                }),
                selectedSla: Schema.String.annotate({
                  description: 'Selected shipping option',
                  jsonSchemaExamples: ['Express'],
                }),
                shippingEstimate: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Estimated time until delivery for the item.',
                    jsonSchemaExamples: ['7d'],
                  }),
                ),
              }),
            ).annotate({
              description: 'Array of objects containing logistics information of each item.',
            }),
            updateStatus: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                jsonSchemaExamples: ['updated'],
              }),
            ),
          }).annotate({ description: 'Shipping information.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:accountName.:environment.com.br/api/fulfillment/pvt/orders/:orderId/fulfill',
    describeRoute({
      deprecated: false,
      description:
        "Creates fulfillment order, meaning that it is an order for the seller's side in a sale made through a marketplace. This order assumes the transaction itself has already happened on the marketplace's side and, therfore, cares only about the fulfillment side. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
      operationId: 'AuthorizeDispatchForFulfillmentOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { marketplaceOrderId: '123' } } },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Authorize dispatch for fulfillment order',
      tags: ['External Marketplace'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
          ),
          orderId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MKP-123'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          affiliateId: Schema.String.annotate({ jsonSchemaExamples: ['MKP'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceOrderId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('123')),
          ).annotate({
            description:
              'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
