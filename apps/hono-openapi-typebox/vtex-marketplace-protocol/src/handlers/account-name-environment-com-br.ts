import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sc: Type.Optional(Type.String({ examples: ['1'] })),
          affiliateId: Type.String({ examples: ['MKP'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          clientProfileData: Type.Object(
            {
              corporateDocument: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Corporate document, if the customer is a legal entity.',
                    examples: ['12345678000100'],
                  }),
                  Type.Null(),
                ]),
              ),
              corporateName: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Company name, if the customer is a legal entity.',
                    examples: ['company-name'],
                  }),
                  Type.Null(),
                ]),
              ),
              corporatePhone: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Corporate phone number, if the customer is a legal entity.',
                    examples: ['+551100988887777'],
                  }),
                  Type.Null(),
                ]),
              ),
              document: Type.String({
                description:
                  'Document informed by the customer. Validation depends on the country.',
                examples: ['123456789'],
              }),
              documentType: Type.String({
                description: 'Type of the document informed by the customer.',
                examples: ['cpf'],
              }),
              email: Type.String({
                description: "Customer's email address.",
                examples: ['customer@examplemail.com'],
              }),
              firstName: Type.String({
                description: "Customer's first name.",
                examples: ['first-name'],
              }),
              isCorporate: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description: '`true` if the customer is a legal entity.',
                    examples: [false],
                  }),
                  Type.Null(),
                ]),
              ),
              lastName: Type.String({
                description: "Customer's last name.",
                examples: ['last-name'],
              }),
              phone: Type.Optional(
                Type.String({
                  description: "Customer's phone number.",
                  examples: ['+55110988887777'],
                }),
              ),
              stateInscription: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'State inscription, if the customer is a legal entity.',
                    examples: ['12345678'],
                  }),
                  Type.Null(),
                ]),
              ),
              tradeName: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Trade name, if the customer is a legal entity.',
                    examples: ['trade-name'],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            { description: "Customer's profile information." },
          ),
          isCreatedAsync: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
              examples: [false],
            }),
          ),
          items: Type.Array(
            Type.Object(
              {
                attachments: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Array containing information on attachments.',
                  }),
                ),
                bundleItems: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.Integer({ description: 'Service identifier.', examples: [1034] }),
                      ),
                      name: Type.Optional(
                        Type.String({ description: 'Service name.', examples: ['name-example'] }),
                      ),
                      price: Type.Optional(
                        Type.Integer({
                          description: 'Service price. The last two digits are the cents.',
                          examples: [199],
                        }),
                      ),
                      type: Type.Optional(
                        Type.String({ description: 'Service type.', examples: ['type-example'] }),
                      ),
                    }),
                    {
                      description:
                        'Information on services sold along with the SKU. Example: a gift package.',
                    },
                  ),
                ),
                commission: Type.Optional(
                  Type.Integer({ description: 'Comission.', examples: [10] }),
                ),
                freightCommission: Type.Optional(
                  Type.Integer({ description: 'Freight comission', examples: [10] }),
                ),
                id: Type.String({ description: 'The SKU ID.', examples: ['123'] }),
                isGift: Type.Optional(
                  Type.Boolean({
                    description: 'Indicates whether the order is a gift.',
                    default: false,
                  }),
                ),
                itemAttachment: Type.Optional(
                  Type.Object(
                    {
                      content: Type.Optional(
                        Type.String({
                          description:
                            'Content referring to the customization requested by the customer.',
                          examples: ['content-example'],
                        }),
                      ),
                      name: Type.Optional(
                        Type.String({
                          description: 'Attachment name.',
                          examples: ['name-example'],
                        }),
                      ),
                    },
                    { description: 'Item attachment.' },
                  ),
                ),
                measurementUnit: Type.Optional(
                  Type.String({ description: 'SKU measurement unit.', examples: ['g'] }),
                ),
                price: Type.Optional(
                  Type.Integer({
                    description:
                      'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                    examples: [2499],
                  }),
                ),
                priceTags: Type.Optional(
                  Type.Array(
                    Type.Object({
                      identifier: Type.Optional(
                        Type.String({
                          description: 'Price tag identifier.',
                          examples: ['1234abc-5678b-1234c'],
                        }),
                      ),
                      isPercentual: Type.Optional(
                        Type.Boolean({
                          description: '`true` if price tag value is applied through a percentage.',
                          default: false,
                        }),
                      ),
                      name: Type.Optional(
                        Type.String({
                          description: 'Price tag name.',
                          examples: ['discount@name-1234abc-5678b-1234c'],
                        }),
                      ),
                      rawValue: Type.Optional(
                        Type.Integer({ description: 'Price tag value.', examples: [-12] }),
                      ),
                      value: Type.Optional(
                        Type.Integer({ description: 'Price tag raw value.', examples: [-1200] }),
                      ),
                    }),
                    {
                      description:
                        'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                    },
                  ),
                ),
                quantity: Type.Integer({
                  description:
                    'The quantity of items of this specific SKU in the cart to be simulated.',
                  examples: [1],
                }),
                seller: Type.String({
                  description:
                    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                  examples: ['1'],
                }),
                unitMultiplier: Type.Optional(
                  Type.Integer({ description: 'SKU unit multiplier.', examples: [1] }),
                ),
              },
              { examples: [{ id: '123456789', quantity: 1, seller: '1' }] },
            ),
            {
              description: "Array of objects containing information on each of the order's items.",
            },
          ),
          marketingData: Type.Optional(
            Type.Object({
              utmCampaign: Type.Optional(
                Type.String({ description: 'UTM campaign', examples: ['Black friday'] }),
              ),
              utmMedium: Type.Optional(
                Type.String({ description: 'UTM medium.', examples: ['CPC'] }),
              ),
              utmSource: Type.Optional(
                Type.String({ description: 'UTM source.', examples: ['Facebook'] }),
              ),
              utmiCampaign: Type.Optional(
                Type.String({
                  description: 'utmi_campaign (internal utm)',
                  examples: ['utmi_campaign-exmaple'],
                }),
              ),
              utmiPage: Type.Optional(
                Type.String({
                  description: 'utmi_page (internal utm)',
                  examples: ['utmi_page-example'],
                }),
              ),
              utmiPart: Type.Optional(
                Type.String({
                  description: 'utmi_part (internal utm)',
                  examples: ['utmi_part-exmaple'],
                }),
              ),
            }),
          ),
          marketplaceOrderId: Type.String({
            description: 'ID of the order in the marketplace.',
            examples: ['123456789'],
          }),
          marketplacePaymentValue: Type.Integer({
            description: 'Value of the payment made to the marketplace.',
            examples: [100],
          }),
          marketplaceServicesEndpoint: Type.String({
            description:
              'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
            examples: ['https://exampleseller.marketplaceservices.com'],
          }),
          openTextField: Type.Optional(
            Type.String({
              description:
                'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
              examples: ['open-text-example'],
            }),
          ),
          paymentData: Type.Optional(
            Type.Union([
              Type.Object(
                {},
                {
                  description:
                    'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
                  default: null,
                },
              ),
              Type.Null(),
            ]),
          ),
          shippingData: Type.Object(
            {
              address: Type.Optional(
                Type.Object(
                  {
                    addressId: Type.Optional(
                      Type.String({ description: 'Address ID.', examples: ['Home'] }),
                    ),
                    addressType: Type.String({
                      description:
                        'Type of address. For example, `Residential` or `Pickup`, among others.',
                      examples: ['residential'],
                    }),
                    city: Type.String({
                      description: 'City of the shipping address.',
                      examples: ['Rio de Janeiro'],
                    }),
                    complement: Type.Optional(
                      Type.String({
                        description: 'Complement to the shipping address in case it applies.',
                        examples: ['3rd floor'],
                      }),
                    ),
                    country: Type.String({
                      description: 'Three letter ISO code of the country of the shipping address.',
                      examples: ['BRA'],
                    }),
                    geoCoordinates: Type.Optional(
                      Type.Array(Type.String({ examples: ['00.00000'] }), {
                        description:
                          'Array with two strings with geocoordinates, first latitude, then longitude.',
                      }),
                    ),
                    neighborhood: Type.Optional(
                      Type.String({
                        description: 'Neighborhood of the shipping address.',
                        examples: ['Botafogo'],
                      }),
                    ),
                    number: Type.String({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                      examples: ['300'],
                    }),
                    postalCode: Type.String({
                      description: 'Postal Code. Validation depends on the country.',
                      examples: ['12345000'],
                    }),
                    receiverName: Type.String({
                      description: 'Name of the person who is going to receive the order.',
                      examples: ['receiver-name'],
                    }),
                    reference: Type.Optional(
                      Type.String({
                        description:
                          'Complement that might help locate the shipping address more precisely in case of delivery.',
                        examples: ['Grey building'],
                      }),
                    ),
                    state: Type.String({
                      description: 'State of the shipping address.',
                      examples: ['Rio de Janeiro'],
                    }),
                    street: Type.String({
                      description: 'Street of the shipping address.',
                      examples: ['Praia de Botafogo'],
                    }),
                  },
                  { description: 'Shipping address.' },
                ),
              ),
              logisticsInfo: Type.Optional(
                Type.Array(
                  Type.Object({
                    deliveryWindow: Type.Optional(
                      Type.Object(
                        {
                          endDateUtc: Type.Optional(
                            Type.String({
                              description: 'Delivery window ending day and time in UTC.',
                              examples: ['2021-07-13T23:59:59+00:00'],
                            }),
                          ),
                          lisPrice: Type.Optional(
                            Type.Integer({
                              description: 'Delivery window list price.',
                              default: 0,
                            }),
                          ),
                          price: Type.Optional(
                            Type.Integer({ description: 'Delivery window price.', default: 0 }),
                          ),
                          startDateUtc: Type.Optional(
                            Type.String({
                              description: 'Delivery window starting day and time in UTC.',
                              examples: ['2021-07-13T00:00:00+00:00'],
                            }),
                          ),
                          tax: Type.Optional(
                            Type.Integer({ description: 'Delivery window tax.', default: 0 }),
                          ),
                        },
                        {
                          description:
                            'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                        },
                      ),
                    ),
                    itemIndex: Type.Integer({
                      description: 'Index of the item in the `items` array, starting from 0.',
                      examples: [0],
                    }),
                    lockTTL: Type.Optional(
                      Type.String({
                        description: 'Logistics reservation waiting time.',
                        examples: ['8d'],
                      }),
                    ),
                    price: Type.Integer({
                      description:
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                      examples: [1099],
                    }),
                    selectedSla: Type.String({
                      description: 'Selected shipping option',
                      examples: ['Express'],
                    }),
                    shippingEstimate: Type.Optional(
                      Type.String({
                        description: 'Estimated time until delivery for the item.',
                        examples: ['7d'],
                      }),
                    ),
                  }),
                  {
                    description: 'Array of objects containing logistics information of each item.',
                  },
                ),
              ),
              updateStatus: Type.Optional(
                Type.String({
                  description:
                    'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                  examples: ['updated'],
                }),
              ),
            },
            { description: 'Shipping information.' },
          ),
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
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
          orderId: Type.Optional(Type.String({ default: 'MKP-123' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sc: Type.Optional(Type.String({ examples: ['1'] })),
          affiliateId: Type.String({ examples: ['MKP'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          marketplaceOrderId: Type.Optional(
            Type.String({
              description:
                'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
              default: '123',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
