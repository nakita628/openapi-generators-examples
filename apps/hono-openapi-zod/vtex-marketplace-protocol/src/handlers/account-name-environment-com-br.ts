import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    validator(
      'query',
      z.object({
        sc: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        affiliateId: z.string().meta({ examples: ['MKP'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .nullable()
              .meta({
                description: 'Corporate document, if the customer is a legal entity.',
                examples: ['12345678000100'],
              })
              .exactOptional(),
            corporateName: z
              .string()
              .nullable()
              .meta({
                description: 'Company name, if the customer is a legal entity.',
                examples: ['company-name'],
              })
              .exactOptional(),
            corporatePhone: z
              .string()
              .nullable()
              .meta({
                description: 'Corporate phone number, if the customer is a legal entity.',
                examples: ['+551100988887777'],
              })
              .exactOptional(),
            document: z
              .string()
              .meta({
                description:
                  'Document informed by the customer. Validation depends on the country.',
                examples: ['123456789'],
              }),
            documentType: z
              .string()
              .meta({
                description: 'Type of the document informed by the customer.',
                examples: ['cpf'],
              }),
            email: z
              .string()
              .meta({
                description: "Customer's email address.",
                examples: ['customer@examplemail.com'],
              }),
            firstName: z
              .string()
              .meta({ description: "Customer's first name.", examples: ['first-name'] }),
            isCorporate: z
              .boolean()
              .nullable()
              .meta({ description: '`true` if the customer is a legal entity.', examples: [false] })
              .exactOptional(),
            lastName: z
              .string()
              .meta({ description: "Customer's last name.", examples: ['last-name'] }),
            phone: z
              .string()
              .meta({ description: "Customer's phone number.", examples: ['+55110988887777'] })
              .exactOptional(),
            stateInscription: z
              .string()
              .nullable()
              .meta({
                description: 'State inscription, if the customer is a legal entity.',
                examples: ['12345678'],
              })
              .exactOptional(),
            tradeName: z
              .string()
              .nullable()
              .meta({
                description: 'Trade name, if the customer is a legal entity.',
                examples: ['trade-name'],
              })
              .exactOptional(),
          })
          .meta({ description: "Customer's profile information." }),
        isCreatedAsync: z
          .boolean()
          .meta({
            description:
              'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
            examples: [false],
          })
          .exactOptional(),
        items: z
          .array(
            z
              .object({
                attachments: z
                  .array(z.string())
                  .meta({ description: 'Array containing information on attachments.' })
                  .exactOptional(),
                bundleItems: z
                  .array(
                    z.object({
                      id: z
                        .int()
                        .meta({ description: 'Service identifier.', examples: [1034] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'Service name.', examples: ['name-example'] })
                        .exactOptional(),
                      price: z
                        .int()
                        .meta({
                          description: 'Service price. The last two digits are the cents.',
                          examples: [199],
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ description: 'Service type.', examples: ['type-example'] })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Information on services sold along with the SKU. Example: a gift package.',
                  })
                  .exactOptional(),
                commission: z
                  .int()
                  .meta({ description: 'Comission.', examples: [10] })
                  .exactOptional(),
                freightCommission: z
                  .int()
                  .meta({ description: 'Freight comission', examples: [10] })
                  .exactOptional(),
                id: z.string().meta({ description: 'The SKU ID.', examples: ['123'] }),
                isGift: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Indicates whether the order is a gift.' })
                  .exactOptional(),
                itemAttachment: z
                  .object({
                    content: z
                      .string()
                      .meta({
                        description:
                          'Content referring to the customization requested by the customer.',
                        examples: ['content-example'],
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Attachment name.', examples: ['name-example'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Item attachment.' })
                  .exactOptional(),
                measurementUnit: z
                  .string()
                  .meta({ description: 'SKU measurement unit.', examples: ['g'] })
                  .exactOptional(),
                price: z
                  .int()
                  .meta({
                    description:
                      'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                    examples: [2499],
                  })
                  .exactOptional(),
                priceTags: z
                  .array(
                    z.object({
                      identifier: z
                        .string()
                        .meta({
                          description: 'Price tag identifier.',
                          examples: ['1234abc-5678b-1234c'],
                        })
                        .exactOptional(),
                      isPercentual: z
                        .boolean()
                        .default(false)
                        .meta({
                          description: '`true` if price tag value is applied through a percentage.',
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({
                          description: 'Price tag name.',
                          examples: ['discount@name-1234abc-5678b-1234c'],
                        })
                        .exactOptional(),
                      rawValue: z
                        .int()
                        .meta({ description: 'Price tag value.', examples: [-12] })
                        .exactOptional(),
                      value: z
                        .int()
                        .meta({ description: 'Price tag raw value.', examples: [-1200] })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                  })
                  .exactOptional(),
                quantity: z
                  .int32()
                  .meta({
                    description:
                      'The quantity of items of this specific SKU in the cart to be simulated.',
                    examples: [1],
                  }),
                seller: z
                  .string()
                  .meta({
                    description:
                      'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                    examples: ['1'],
                  }),
                unitMultiplier: z
                  .int()
                  .meta({ description: 'SKU unit multiplier.', examples: [1] })
                  .exactOptional(),
              })
              .meta({ examples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
          )
          .meta({
            description: "Array of objects containing information on each of the order's items.",
          }),
        marketingData: z
          .object({
            utmCampaign: z
              .string()
              .meta({ description: 'UTM campaign', examples: ['Black friday'] })
              .exactOptional(),
            utmMedium: z
              .string()
              .meta({ description: 'UTM medium.', examples: ['CPC'] })
              .exactOptional(),
            utmSource: z
              .string()
              .meta({ description: 'UTM source.', examples: ['Facebook'] })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .meta({
                description: 'utmi_campaign (internal utm)',
                examples: ['utmi_campaign-exmaple'],
              })
              .exactOptional(),
            utmiPage: z
              .string()
              .meta({ description: 'utmi_page (internal utm)', examples: ['utmi_page-example'] })
              .exactOptional(),
            utmiPart: z
              .string()
              .meta({ description: 'utmi_part (internal utm)', examples: ['utmi_part-exmaple'] })
              .exactOptional(),
          })
          .exactOptional(),
        marketplaceOrderId: z
          .string()
          .meta({ description: 'ID of the order in the marketplace.', examples: ['123456789'] }),
        marketplacePaymentValue: z
          .int()
          .meta({ description: 'Value of the payment made to the marketplace.', examples: [100] }),
        marketplaceServicesEndpoint: z
          .string()
          .meta({
            description:
              'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
            examples: ['https://exampleseller.marketplaceservices.com'],
          }),
        openTextField: z
          .string()
          .meta({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
            examples: ['open-text-example'],
          })
          .exactOptional(),
        paymentData: z
          .object({})
          .nullable()
          .default(null)
          .meta({
            description:
              'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          })
          .exactOptional(),
        shippingData: z
          .object({
            address: z
              .object({
                addressId: z
                  .string()
                  .meta({ description: 'Address ID.', examples: ['Home'] })
                  .exactOptional(),
                addressType: z
                  .string()
                  .meta({
                    description:
                      'Type of address. For example, `Residential` or `Pickup`, among others.',
                    examples: ['residential'],
                  }),
                city: z
                  .string()
                  .meta({
                    description: 'City of the shipping address.',
                    examples: ['Rio de Janeiro'],
                  }),
                complement: z
                  .string()
                  .meta({
                    description: 'Complement to the shipping address in case it applies.',
                    examples: ['3rd floor'],
                  })
                  .exactOptional(),
                country: z
                  .string()
                  .meta({
                    description: 'Three letter ISO code of the country of the shipping address.',
                    examples: ['BRA'],
                  }),
                geoCoordinates: z
                  .array(z.string().meta({ examples: ['00.00000'] }))
                  .meta({
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  })
                  .exactOptional(),
                neighborhood: z
                  .string()
                  .meta({
                    description: 'Neighborhood of the shipping address.',
                    examples: ['Botafogo'],
                  })
                  .exactOptional(),
                number: z
                  .string()
                  .meta({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                    examples: ['300'],
                  }),
                postalCode: z
                  .string()
                  .meta({
                    description: 'Postal Code. Validation depends on the country.',
                    examples: ['12345000'],
                  }),
                receiverName: z
                  .string()
                  .meta({
                    description: 'Name of the person who is going to receive the order.',
                    examples: ['receiver-name'],
                  }),
                reference: z
                  .string()
                  .meta({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                    examples: ['Grey building'],
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({
                    description: 'State of the shipping address.',
                    examples: ['Rio de Janeiro'],
                  }),
                street: z
                  .string()
                  .meta({
                    description: 'Street of the shipping address.',
                    examples: ['Praia de Botafogo'],
                  }),
              })
              .meta({ description: 'Shipping address.' })
              .exactOptional(),
            logisticsInfo: z
              .array(
                z.object({
                  deliveryWindow: z
                    .object({
                      endDateUtc: z
                        .string()
                        .meta({
                          description: 'Delivery window ending day and time in UTC.',
                          examples: ['2021-07-13T23:59:59+00:00'],
                        })
                        .exactOptional(),
                      lisPrice: z
                        .int()
                        .default(0)
                        .meta({ description: 'Delivery window list price.' })
                        .exactOptional(),
                      price: z
                        .int()
                        .default(0)
                        .meta({ description: 'Delivery window price.' })
                        .exactOptional(),
                      startDateUtc: z
                        .string()
                        .meta({
                          description: 'Delivery window starting day and time in UTC.',
                          examples: ['2021-07-13T00:00:00+00:00'],
                        })
                        .exactOptional(),
                      tax: z
                        .int()
                        .default(0)
                        .meta({ description: 'Delivery window tax.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                    })
                    .exactOptional(),
                  itemIndex: z
                    .int()
                    .meta({
                      description: 'Index of the item in the `items` array, starting from 0.',
                      examples: [0],
                    }),
                  lockTTL: z
                    .string()
                    .meta({ description: 'Logistics reservation waiting time.', examples: ['8d'] })
                    .exactOptional(),
                  price: z
                    .int()
                    .meta({
                      description:
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                      examples: [1099],
                    }),
                  selectedSla: z
                    .string()
                    .meta({ description: 'Selected shipping option', examples: ['Express'] }),
                  shippingEstimate: z
                    .string()
                    .meta({
                      description: 'Estimated time until delivery for the item.',
                      examples: ['7d'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array of objects containing logistics information of each item.',
              })
              .exactOptional(),
            updateStatus: z
              .string()
              .meta({
                description:
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                examples: ['updated'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Shipping information.' }),
      }),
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
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        orderId: z.string().default('MKP-123'),
      }),
    ),
    validator(
      'query',
      z.object({
        sc: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        affiliateId: z.string().meta({ examples: ['MKP'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        marketplaceOrderId: z
          .string()
          .default('123')
          .meta({
            description:
              'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
