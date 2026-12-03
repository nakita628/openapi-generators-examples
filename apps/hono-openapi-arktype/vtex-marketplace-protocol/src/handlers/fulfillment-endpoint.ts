import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FulfillmentItemSchema, OrderPlacementSchema } from '../components'

export const fulfillmentEndpointHandler = new Hono()
  .post(
    '/:fulfillmentEndpoint/pvt/orderForms/simulation',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint may be called upon by VTEX for fulfillment simulation in the external seller different contexts. See examples below.\n\nWhen a [price](https://developers.vtex.com/docs/api-reference/marketplace-apis#post-/notificator/-sellerId-/changenotification/-skuId-/price) or [inventory](https://developers.vtex.com/docs/api-reference/marketplace-apis#post-/notificator/-sellerId-/changenotification/-skuId-/inventory) notification request returns a response with status `200 OK`, it means that the SKU already exists in the marketplace. Whenever this happens, the marketplace will call the seller to get two updated information about the SKU: Price and Inventory.\n\nThe seller needs to have an endpoint implemented in order to receive this call and send a response containing the requested information to the marketplace. We call it the Fulfillment Simulation endpoint.\n\nIf the seller wishes to include other parameters in this call (like account name, or [sales channel](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV) ID), this should be done within their {fulfillmentEndpoint}. This path is then inserted in the marketplace\'s VTEX admin when [configuring a seller](https://help.vtex.com/en/tutorial/configurando-seller--tutorials_392). \n\nThe marketplace will send an object containing an array of items. The seller must use this list to get the updated information about the referred SKUs and send them back to the marketplace, following the response format explained in the API Reference. \n\nThis call is also applied in the Storefront simulation scenario, in which case the request from VTEX does not send the paramenters `country` and `postalCode`. \nThe call\'s payload can be adapted into two scenarios: \n\n- **Displaying items in the storefront**: the address information can be nulled in the request, since they are not mandatory data for this context.   \n- **Making a shopping cart simulation during checkout**: address information must be sent, since this data is needed to calculate freight values. If the address information (including `postalCode` and `country`) is not sent through the call, VTEX interprets the stock balance as zero. Without a valid stock balance, the seller will not be shown as an option during checkout. \n  \n## Request body example - Indexing simulation\n\n```\n{\n    "items": [\n      {\n        "id": "7908010136043",\n        "quantity": 1,\n        "seller": "1",\n      }\n    ],\n    "isCheckedIn": false,\n  }\n``` \n## Request body example - Checkout simulation\n\n```\n{\n    "items": [\n      {\n        "id": "7908010136043",\n        "quantity": 1,\n        "seller": "1",\n      }\n    ],\n    "postalCode": "22270-030",\n    "country": "BRA",\n  }\n```',
      operationId: 'fulfillment-simulation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  country: type('string').describe(
                    'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
                  ),
                  items: type(
                    type({
                      id: type('string').describe('SKU ID'),
                      listPrice: type('number.integer').describe(
                        'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
                      ),
                      measurementUnit: type('string').describe('SKU’s measurement unit.'),
                      merchantName: type('string').describe(
                        'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
                      ),
                      offerings: type(
                        type({
                          id: type('string').describe('Service ID.'),
                          name: type('string').describe('Service name.'),
                          price: type('number.integer').describe(
                            'Service price. The last two digits are the cents.',
                          ),
                          type: type('string').describe('Type of the service.'),
                        }).describe(
                          'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                        ),
                      )
                        .array()
                        .describe(
                          'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                        ),
                      price: type('number.integer').describe(
                        'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
                      ),
                      priceTags: type(type('string').describe('Promotions applied to the SKU.'))
                        .array()
                        .describe('List with the promotions applied to the SKU.'),
                      priceValidUntil: type('string | null').describe(
                        'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
                      ),
                      quantity: type('number.integer').describe(
                        'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                      ),
                      requestIndex: type('number.integer').describe(
                        'Position of this item in the original array (request).',
                      ),
                      seller: type('string').describe(
                        'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
                      ),
                      unitMultiplier: type('number.integer').describe(
                        'SKU unit multiplier. The default value is 1.',
                      ),
                    }).describe('Contains the data about each SKU in the cart.'),
                  )
                    .array()
                    .describe('Contains the data about each SKU in the cart.'),
                  logisticsInfo: type(
                    type({
                      deliveryChannels: type(
                        type({
                          id: type('string').describe(
                            'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                          ),
                          stockBalance: type('number.integer').describe(
                            'Stock balance for the channel type selected in the previous field.',
                          ),
                        }).describe(
                          'Object containing ID and stockbalance of each delivery channel.',
                        ),
                      )
                        .array()
                        .describe('Array contains the stock balance for each channel.'),
                      itemIndex: type('number.integer').describe(
                        'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
                      ),
                      quantity: type('number.integer').describe(
                        'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                      ),
                      shipsTo: type(type('string').describe('Array of country codes'))
                        .array()
                        .describe(
                          'ISO 3-digit code of the countries to where the SKU is delivered.',
                        ),
                      slas: type(
                        type({
                          availableDeliveryWindows: type(
                            type({
                              endDateUtc: type('string').describe(
                                'End date of the delivery window.',
                              ),
                              price: type('number.integer').describe(
                                'Extra price for scheduled delivery. The last two digits are the cents.',
                              ),
                              startDateUtc: type('string').describe(
                                'Start date of the delivery window.',
                              ),
                            }).describe('Object with delivery windows information.'),
                          )
                            .array()
                            .describe('Contains the delivery windows available for the SLA.'),
                          deliveryChannel: type('string').describe(
                            'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                          ),
                          id: type('string').describe('Identifier of the delivery method.'),
                          name: type('string').describe('Name of the delivery method.'),
                          pickupStoreInfo: type(
                            type({
                              additionalInfo: type('string').describe(
                                'Description or extra information about the pickup point.',
                              ),
                              address: type({
                                addressId: type('string').describe('Identifies the pickup point.'),
                                addressType: type('string').describe(
                                  'The possible value is pickup.',
                                ),
                                city: type('string').describe("Pickup point's city."),
                                complement: type('string').describe(
                                  'Complement of the pickup point address.',
                                ),
                                country: type('string').describe(
                                  '3-digit ISO code of the country where the pickup point is located.',
                                ),
                                geoCoordinates: type(
                                  type('number').describe(
                                    'Contains the geographic coordinates of the pickup point.',
                                  ),
                                )
                                  .array()
                                  .describe(
                                    'Contains the geographic coordinates of the pickup point.',
                                  ),
                                neighborhood: type('string').describe(
                                  'Neighborhood where the pickup point is located.',
                                ),
                                number: type('string').describe(
                                  'Address number of the pickup point.',
                                ),
                                postalCode: type('string').describe(
                                  'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                                ),
                                receiverName: type('string | null').describe(
                                  'Name of the person who will receive the product. May be sent as `null`.',
                                ),
                                reference: type('string | null').describe(
                                  'A reference for the pickup point address. ',
                                ),
                                state: type('string').describe("Pickup point's state."),
                                street: type('string').describe(
                                  'Street where the pickup point is located.',
                                ),
                              }).describe('Address data of the pickup point.'),
                              friendlyName: type('string').describe(
                                'Friendly name of the pickup point.',
                              ),
                              isPickupStore: type('boolean').describe(
                                '`true` if it is a pickup point.',
                              ),
                            }),
                          )
                            .or('null')
                            .describe(
                              'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                            ),
                          price: type('number.integer').describe(
                            'Delivery price. The two last digits are the cents.',
                          ),
                          shippingEstimate: type('string').describe(
                            'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                          ),
                        }).describe('Object with delivery methods information.'),
                      )
                        .array()
                        .describe('Contains the available delivery methods.'),
                      stockBalance: type('number.integer').describe('Stock balance of the SKU.'),
                    }).describe('An explanation about the purpose of this instance.'),
                  )
                    .array()
                    .describe(
                      'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
                    ),
                  postalCode: type('string').describe(
                    'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                  ),
                }).describe('Expected response body of fulfillment simulation'),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Fulfillment simulation - External Seller',
      tags: ['External Seller'],
    }),
    validator('param', type({ fulfillmentEndpoint: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    validator(
      'json',
      type({
        'country?': type('string').describe(
          'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        ),
        'geoCoordinates?': type('string[]').describe(
          'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
        ),
        'items?': type(FulfillmentItemSchema).array().describe('Array containing the cart items.'),
        postalCode: type('string').describe(
          'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
        ),
        'sc?': type('string').describe(
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders',
    describeRoute({
      description:
        'This request is sent by VTEX to the external seller once the customer finishes their checkout, to let the seller know there is a newly placed order. It does that by calling the **Order Placement** endpoint, which needs to be implemented by the seller.\n\nThe marketplace will send information such as the items contained in the cart, the client’s profile data, the shipping data, and the payment data. With all that, the seller will be able to create the order in their own store.',
      operationId: 'order-placement',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    clientProfileData: {
                      corporateDocument: null,
                      corporateName: null,
                      corporatePhone: null,
                      document: '3244239851',
                      documentType: null,
                      email: '32172239852@gmail.com.br',
                      firstName: 'John',
                      isCorporate: false,
                      lastName: 'Smith',
                      phone: '399271258',
                      stateInscription: null,
                      tradeName: null,
                      userProfileId: null,
                    },
                    items: [
                      {
                        Seller: '1',
                        attachments: [],
                        bundleItems: [],
                        commission: 0,
                        freightCommission: 0,
                        id: '2002495',
                        isGift: false,
                        itemAttachment: { content: {}, name: null },
                        measurementUnit: null,
                        price: 9990,
                        priceTags: [],
                        quantity: 1,
                        unitMultiplier: 0,
                      },
                    ],
                    marketingData: {
                      utmCampaign: 'freeshipping',
                      utmMedium: '',
                      utmSource: 'buscape',
                      utmiCampaign: 'artscase for iphone 5',
                      utmiPage: '_',
                      utmiPart: 'BuscaFullText',
                    },
                    marketplaceOrderId: '959311095',
                    marketplacePaymentValue: 11080,
                    marketplaceServicesEndpoint: 'https://marketplaceservicesendpoint/',
                    openTextField: null,
                    paymentData: null,
                    shippingData: {
                      address: {
                        addressId: 'Home',
                        addressType: 'Residencial',
                        city: 'Americana',
                        complement: null,
                        country: 'BRA',
                        geoCoordinates: [],
                        neighborhood: 'SÃO JOSÉ',
                        number: '311',
                        postalCode: '13476103',
                        receiverName: 'John Smith',
                        reference: 'Bairro Praia Azul / Posto de Saúde 17',
                        state: 'SP',
                        street: 'JOÃO DAMÁZIO GOMES',
                      },
                      logisticsInfo: [
                        {
                          deliveryWindow: null,
                          itemIndex: 0,
                          lockTTL: '8d',
                          price: 1090,
                          selectedSla: 'Regular',
                          shippingEstimate: '7d',
                        },
                      ],
                      updateStatus: 'updated',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Order placement',
      tags: ['External Seller'],
    }),
    validator('param', type({ fulfillmentEndpoint: 'string' })),
    validator(
      'header',
      type({
        'content-length': 'string',
        authorization: 'string',
        'x-vtex-api-appkey': 'string',
        'x-vtex-api-apptoken': 'string',
        accept: 'string',
        'accept-enconding': 'string',
        'x-vtex-operation-id': 'string',
        'x-forwarded-proto': 'string',
        'x-forwarded-for': 'string',
        'x-vtex-cache-client-bypass': 'string',
        'content-type': 'string',
        traceparent: 'string',
      }),
    ),
    validator('json', OrderPlacementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:orderId/cancel',
    describeRoute({
      description:
        'This request may be sent from VTEX to the external seller in case of order cancelation. For that, the seller will need to implement the Marketplace order cancellation endpoint. Whenever this request is received by the seler, the order should be canceled and the fulfillment flow should not proceed. \n\nFor the seller to: \n\n- **Evaluate a cancellation request:** it is possible to send an empty body as a response to the cancellation request, meaning that the seller is evaluating whether to proceed with the cancellation or not. \n\n- **Confirm the cancellation request:** it is possible to confirm the order cancellation by the marketplace by responding to the call with a body including only one information: the `marketplaceOrderId`, which identifies the order in the marketplace. The seller should use this ID to trigger the cancellation of the corresponding order. The seller should then respond with the same `marketplaceOrderId` and also with the `orderId`, which identifies the order in the seller, the date and time of the notification receipt, and a protocol code that confirms the receipt of the request (which may have the value `null`). \n\n- **Refuse a cancellation request:** it is possible to to [send the Invoice](https://developers.vtex.com/vtex-rest-api/reference/external-seller#send-invoice), meaning that the cancellation has been denied, and the flow continues to the [Order Invoicing](https://developers.vtex.com/vtex-rest-api/docs/external-seller-integration-connector#order-invoicing) step, and the ones that follow it. \n\nThis call should be made twice: once for the *Evaluate cancellation request* scenario, and a second time to *Confirm cancellation* or *Refuse cancellation*.',
      operationId: 'mkp-order-cancellation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2019-05-09 15:31:23',
                    marketplaceOrderId: '959311095',
                    orderId: '1138342255777-01',
                    receipt: 'e39d05f9-0c54-4469-a626-8bb5cff169f8',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Marketplace order cancellation',
      tags: ['External Seller'],
    }),
    validator('param', type({ fulfillmentEndpoint: 'string', orderId: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    validator(
      'json',
      type({
        marketplaceOrderId: type('string').describe(
          'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:fulfillmentEndpoint/pvt/orders/:sellerOrderId/fulfill',
    describeRoute({
      description:
        'This request is sent from VTEX to the seller after the payment is approved, to notify them that the fulfillment process can start.',
      operationId: 'authorize-fulfillment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2014-10-06 18:52:00',
                    marketplaceOrderId: '959311095',
                    orderId: '1138342255777-01',
                    receipt: 'e39d05f9-0c54-4469-a626-8bb5cff169f8',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Authorize fulfillment',
      tags: ['External Seller'],
    }),
    validator('param', type({ fulfillmentEndpoint: 'string', sellerOrderId: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    validator(
      'json',
      type({
        marketplaceOrderId: type('string').describe(
          'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
