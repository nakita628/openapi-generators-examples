import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    validator('param', type({ accountName: 'string', environment: 'string' })),
    validator('query', type({ 'sc?': 'string', affiliateId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        clientProfileData: type({
          'corporateDocument?': type('string | null').describe(
            'Corporate document, if the customer is a legal entity.',
          ),
          'corporateName?': type('string | null').describe(
            'Company name, if the customer is a legal entity.',
          ),
          'corporatePhone?': type('string | null').describe(
            'Corporate phone number, if the customer is a legal entity.',
          ),
          document: type('string').describe(
            'Document informed by the customer. Validation depends on the country.',
          ),
          documentType: type('string').describe('Type of the document informed by the customer.'),
          email: type('string').describe("Customer's email address."),
          firstName: type('string').describe("Customer's first name."),
          'isCorporate?': type('boolean | null').describe(
            '`true` if the customer is a legal entity.',
          ),
          lastName: type('string').describe("Customer's last name."),
          'phone?': type('string').describe("Customer's phone number."),
          'stateInscription?': type('string | null').describe(
            'State inscription, if the customer is a legal entity.',
          ),
          'tradeName?': type('string | null').describe(
            'Trade name, if the customer is a legal entity.',
          ),
        }).describe("Customer's profile information."),
        'isCreatedAsync?': type('boolean').describe(
          'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
        ),
        items: type(
          type({
            'attachments?': type('string[]').describe(
              'Array containing information on attachments.',
            ),
            'bundleItems?': type(
              type({
                'id?': type('number.integer').describe('Service identifier.'),
                'name?': type('string').describe('Service name.'),
                'price?': type('number.integer').describe(
                  'Service price. The last two digits are the cents.',
                ),
                'type?': type('string').describe('Service type.'),
              }),
            )
              .array()
              .describe(
                'Information on services sold along with the SKU. Example: a gift package.',
              ),
            'commission?': type('number.integer').describe('Comission.'),
            'freightCommission?': type('number.integer').describe('Freight comission'),
            id: type('string').describe('The SKU ID.'),
            'isGift?': type('boolean').describe('Indicates whether the order is a gift.'),
            'itemAttachment?': type({
              'content?': type('string').describe(
                'Content referring to the customization requested by the customer.',
              ),
              'name?': type('string').describe('Attachment name.'),
            }).describe('Item attachment.'),
            'measurementUnit?': type('string').describe('SKU measurement unit.'),
            'price?': type('number.integer').describe(
              'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
            ),
            'priceTags?': type(
              type({
                'identifier?': type('string').describe('Price tag identifier.'),
                'isPercentual?': type('boolean').describe(
                  '`true` if price tag value is applied through a percentage.',
                ),
                'name?': type('string').describe('Price tag name.'),
                'rawValue?': type('number.integer').describe('Price tag value.'),
                'value?': type('number.integer').describe('Price tag raw value.'),
              }),
            )
              .array()
              .describe(
                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              ),
            quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'The quantity of items of this specific SKU in the cart to be simulated.',
            ),
            seller: type('string').describe(
              'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
            ),
            'unitMultiplier?': type('number.integer').describe('SKU unit multiplier.'),
          }),
        )
          .array()
          .describe("Array of objects containing information on each of the order's items."),
        'marketingData?': type({
          'utmCampaign?': type('string').describe('UTM campaign'),
          'utmMedium?': type('string').describe('UTM medium.'),
          'utmSource?': type('string').describe('UTM source.'),
          'utmiCampaign?': type('string').describe('utmi_campaign (internal utm)'),
          'utmiPage?': type('string').describe('utmi_page (internal utm)'),
          'utmiPart?': type('string').describe('utmi_part (internal utm)'),
        }),
        marketplaceOrderId: type('string').describe('ID of the order in the marketplace.'),
        marketplacePaymentValue: type('number.integer').describe(
          'Value of the payment made to the marketplace.',
        ),
        marketplaceServicesEndpoint: type('string').describe(
          'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
        ),
        'openTextField?': type('string').describe(
          'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
        ),
        'paymentData?': type(type({}))
          .or('null')
          .describe(
            'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          ),
        shippingData: type({
          'address?': type({
            'addressId?': type('string').describe('Address ID.'),
            addressType: type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`, among others.',
            ),
            city: type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address in case it applies.',
            ),
            country: type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('string[]').describe(
              'Array with two strings with geocoordinates, first latitude, then longitude.',
            ),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            number: type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            postalCode: type('string').describe('Postal Code. Validation depends on the country.'),
            receiverName: type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            state: type('string').describe('State of the shipping address.'),
            street: type('string').describe('Street of the shipping address.'),
          }).describe('Shipping address.'),
          'logisticsInfo?': type(
            type({
              'deliveryWindow?': type({
                'endDateUtc?': type('string').describe(
                  'Delivery window ending day and time in UTC.',
                ),
                'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                'price?': type('number.integer').describe('Delivery window price.'),
                'startDateUtc?': type('string').describe(
                  'Delivery window starting day and time in UTC.',
                ),
                'tax?': type('number.integer').describe('Delivery window tax.'),
              }).describe(
                'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
              ),
              itemIndex: type('number.integer').describe(
                'Index of the item in the `items` array, starting from 0.',
              ),
              'lockTTL?': type('string').describe('Logistics reservation waiting time.'),
              price: type('number.integer').describe(
                "Shipping price for the item. Does not account for the whole order's shipping price.",
              ),
              selectedSla: type('string').describe('Selected shipping option'),
              'shippingEstimate?': type('string').describe(
                'Estimated time until delivery for the item.',
              ),
            }),
          )
            .array()
            .describe('Array of objects containing logistics information of each item.'),
          'updateStatus?': type('string').describe(
            'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
          ),
        }).describe('Shipping information.'),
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
    validator('param', type({ accountName: 'string', environment: 'string', orderId: 'string' })),
    validator('query', type({ 'sc?': 'string', affiliateId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        'marketplaceOrderId?': type('string').describe(
          'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
