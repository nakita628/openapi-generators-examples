import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'query',
      v.object({
        sc: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        clientProfileData: v.pipe(
          v.object({
            corporateDocument: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('Corporate document, if the customer is a legal entity.'),
                v.metadata({ examples: ['12345678000100'] }),
              ),
            ),
            corporateName: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('Company name, if the customer is a legal entity.'),
                v.metadata({ examples: ['company-name'] }),
              ),
            ),
            corporatePhone: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('Corporate phone number, if the customer is a legal entity.'),
                v.metadata({ examples: ['+551100988887777'] }),
              ),
            ),
            document: v.pipe(
              v.string(),
              v.description(
                'Document informed by the customer. Validation depends on the country.',
              ),
              v.metadata({ examples: ['123456789'] }),
            ),
            documentType: v.pipe(
              v.string(),
              v.description('Type of the document informed by the customer.'),
              v.metadata({ examples: ['cpf'] }),
            ),
            email: v.pipe(
              v.string(),
              v.description("Customer's email address."),
              v.metadata({ examples: ['customer@examplemail.com'] }),
            ),
            firstName: v.pipe(
              v.string(),
              v.description("Customer's first name."),
              v.metadata({ examples: ['first-name'] }),
            ),
            isCorporate: v.optional(
              v.pipe(
                v.nullable(v.boolean()),
                v.description('`true` if the customer is a legal entity.'),
                v.metadata({ examples: [false] }),
              ),
            ),
            lastName: v.pipe(
              v.string(),
              v.description("Customer's last name."),
              v.metadata({ examples: ['last-name'] }),
            ),
            phone: v.optional(
              v.pipe(
                v.string(),
                v.description("Customer's phone number."),
                v.metadata({ examples: ['+55110988887777'] }),
              ),
            ),
            stateInscription: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('State inscription, if the customer is a legal entity.'),
                v.metadata({ examples: ['12345678'] }),
              ),
            ),
            tradeName: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('Trade name, if the customer is a legal entity.'),
                v.metadata({ examples: ['trade-name'] }),
              ),
            ),
          }),
          v.description("Customer's profile information."),
        ),
        isCreatedAsync: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        items: v.pipe(
          v.array(
            v.pipe(
              v.object({
                attachments: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description('Array containing information on attachments.'),
                  ),
                ),
                bundleItems: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Service identifier.'),
                            v.metadata({ examples: [1034] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Service name.'),
                            v.metadata({ examples: ['name-example'] }),
                          ),
                          price: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Service price. The last two digits are the cents.'),
                            v.metadata({ examples: [199] }),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description('Service type.'),
                            v.metadata({ examples: ['type-example'] }),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'Information on services sold along with the SKU. Example: a gift package.',
                    ),
                  ),
                ),
                commission: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Comission.'),
                    v.metadata({ examples: [10] }),
                  ),
                ),
                freightCommission: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Freight comission'),
                    v.metadata({ examples: [10] }),
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The SKU ID.'),
                  v.metadata({ examples: ['123'] }),
                ),
                isGift: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Indicates whether the order is a gift.'),
                ),
                itemAttachment: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        content: v.pipe(
                          v.string(),
                          v.description(
                            'Content referring to the customization requested by the customer.',
                          ),
                          v.metadata({ examples: ['content-example'] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Attachment name.'),
                          v.metadata({ examples: ['name-example'] }),
                        ),
                      }),
                    ),
                    v.description('Item attachment.'),
                  ),
                ),
                measurementUnit: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('SKU measurement unit.'),
                    v.metadata({ examples: ['g'] }),
                  ),
                ),
                price: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                    ),
                    v.metadata({ examples: [2499] }),
                  ),
                ),
                priceTags: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        identifier: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Price tag identifier.'),
                            v.metadata({ examples: ['1234abc-5678b-1234c'] }),
                          ),
                        ),
                        isPercentual: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            '`true` if price tag value is applied through a percentage.',
                          ),
                        ),
                        name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Price tag name.'),
                            v.metadata({ examples: ['discount@name-1234abc-5678b-1234c'] }),
                          ),
                        ),
                        rawValue: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Price tag value.'),
                            v.metadata({ examples: [-12] }),
                          ),
                        ),
                        value: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Price tag raw value.'),
                            v.metadata({ examples: [-1200] }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                    ),
                  ),
                ),
                quantity: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The quantity of items of this specific SKU in the cart to be simulated.',
                  ),
                  v.metadata({ examples: [1] }),
                ),
                seller: v.pipe(
                  v.string(),
                  v.description(
                    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                  ),
                  v.metadata({ examples: ['1'] }),
                ),
                unitMultiplier: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('SKU unit multiplier.'),
                    v.metadata({ examples: [1] }),
                  ),
                ),
              }),
              v.metadata({ examples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
            ),
          ),
          v.description("Array of objects containing information on each of the order's items."),
        ),
        marketingData: v.optional(
          v.partial(
            v.object({
              utmCampaign: v.pipe(
                v.string(),
                v.description('UTM campaign'),
                v.metadata({ examples: ['Black friday'] }),
              ),
              utmMedium: v.pipe(
                v.string(),
                v.description('UTM medium.'),
                v.metadata({ examples: ['CPC'] }),
              ),
              utmSource: v.pipe(
                v.string(),
                v.description('UTM source.'),
                v.metadata({ examples: ['Facebook'] }),
              ),
              utmiCampaign: v.pipe(
                v.string(),
                v.description('utmi_campaign (internal utm)'),
                v.metadata({ examples: ['utmi_campaign-exmaple'] }),
              ),
              utmiPage: v.pipe(
                v.string(),
                v.description('utmi_page (internal utm)'),
                v.metadata({ examples: ['utmi_page-example'] }),
              ),
              utmiPart: v.pipe(
                v.string(),
                v.description('utmi_part (internal utm)'),
                v.metadata({ examples: ['utmi_part-exmaple'] }),
              ),
            }),
          ),
        ),
        marketplaceOrderId: v.pipe(
          v.string(),
          v.description('ID of the order in the marketplace.'),
          v.metadata({ examples: ['123456789'] }),
        ),
        marketplacePaymentValue: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Value of the payment made to the marketplace.'),
          v.metadata({ examples: [100] }),
        ),
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.description(
            'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
          ),
          v.metadata({ examples: ['https://exampleseller.marketplaceservices.com'] }),
        ),
        openTextField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
            ),
            v.metadata({ examples: ['open-text-example'] }),
          ),
        ),
        paymentData: v.pipe(
          v.optional(v.nullable(v.object({})), null),
          v.description(
            'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          ),
        ),
        shippingData: v.pipe(
          v.partial(
            v.object({
              address: v.pipe(
                v.object({
                  addressId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Address ID.'),
                      v.metadata({ examples: ['Home'] }),
                    ),
                  ),
                  addressType: v.pipe(
                    v.string(),
                    v.description(
                      'Type of address. For example, `Residential` or `Pickup`, among others.',
                    ),
                    v.metadata({ examples: ['residential'] }),
                  ),
                  city: v.pipe(
                    v.string(),
                    v.description('City of the shipping address.'),
                    v.metadata({ examples: ['Rio de Janeiro'] }),
                  ),
                  complement: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Complement to the shipping address in case it applies.'),
                      v.metadata({ examples: ['3rd floor'] }),
                    ),
                  ),
                  country: v.pipe(
                    v.string(),
                    v.description('Three letter ISO code of the country of the shipping address.'),
                    v.metadata({ examples: ['BRA'] }),
                  ),
                  geoCoordinates: v.optional(
                    v.pipe(
                      v.array(v.pipe(v.string(), v.metadata({ examples: ['00.00000'] }))),
                      v.description(
                        'Array with two strings with geocoordinates, first latitude, then longitude.',
                      ),
                    ),
                  ),
                  neighborhood: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Neighborhood of the shipping address.'),
                      v.metadata({ examples: ['Botafogo'] }),
                    ),
                  ),
                  number: v.pipe(
                    v.string(),
                    v.description(
                      'Number of the building, house or apartment in the shipping address.',
                    ),
                    v.metadata({ examples: ['300'] }),
                  ),
                  postalCode: v.pipe(
                    v.string(),
                    v.description('Postal Code. Validation depends on the country.'),
                    v.metadata({ examples: ['12345000'] }),
                  ),
                  receiverName: v.pipe(
                    v.string(),
                    v.description('Name of the person who is going to receive the order.'),
                    v.metadata({ examples: ['receiver-name'] }),
                  ),
                  reference: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                      ),
                      v.metadata({ examples: ['Grey building'] }),
                    ),
                  ),
                  state: v.pipe(
                    v.string(),
                    v.description('State of the shipping address.'),
                    v.metadata({ examples: ['Rio de Janeiro'] }),
                  ),
                  street: v.pipe(
                    v.string(),
                    v.description('Street of the shipping address.'),
                    v.metadata({ examples: ['Praia de Botafogo'] }),
                  ),
                }),
                v.description('Shipping address.'),
              ),
              logisticsInfo: v.pipe(
                v.array(
                  v.object({
                    deliveryWindow: v.optional(
                      v.pipe(
                        v.object({
                          endDateUtc: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Delivery window ending day and time in UTC.'),
                              v.metadata({ examples: ['2021-07-13T23:59:59+00:00'] }),
                            ),
                          ),
                          lisPrice: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 0),
                            v.description('Delivery window list price.'),
                          ),
                          price: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 0),
                            v.description('Delivery window price.'),
                          ),
                          startDateUtc: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Delivery window starting day and time in UTC.'),
                              v.metadata({ examples: ['2021-07-13T00:00:00+00:00'] }),
                            ),
                          ),
                          tax: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 0),
                            v.description('Delivery window tax.'),
                          ),
                        }),
                        v.description(
                          'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                        ),
                      ),
                    ),
                    itemIndex: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Index of the item in the `items` array, starting from 0.'),
                      v.metadata({ examples: [0] }),
                    ),
                    lockTTL: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Logistics reservation waiting time.'),
                        v.metadata({ examples: ['8d'] }),
                      ),
                    ),
                    price: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                      ),
                      v.metadata({ examples: [1099] }),
                    ),
                    selectedSla: v.pipe(
                      v.string(),
                      v.description('Selected shipping option'),
                      v.metadata({ examples: ['Express'] }),
                    ),
                    shippingEstimate: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Estimated time until delivery for the item.'),
                        v.metadata({ examples: ['7d'] }),
                      ),
                    ),
                  }),
                ),
                v.description('Array of objects containing logistics information of each item.'),
              ),
              updateStatus: v.pipe(
                v.string(),
                v.description(
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                ),
                v.metadata({ examples: ['updated'] }),
              ),
            }),
          ),
          v.description('Shipping information.'),
        ),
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
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        orderId: v.optional(v.string(), 'MKP-123'),
      }),
    ),
    validator(
      'query',
      v.object({
        sc: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        marketplaceOrderId: v.pipe(
          v.optional(v.string(), '123'),
          v.description(
            'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
