import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.pipe(
                  v.object({
                    country: v.pipe(
                      v.string(),
                      v.description(
                        'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
                      ),
                      v.metadata({ examples: ['BRA'] }),
                    ),
                    items: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description('SKU ID'),
                              v.metadata({ examples: ['2000037'] }),
                            ),
                            listPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
                              ),
                              v.metadata({ examples: [67203] }),
                            ),
                            measurementUnit: v.pipe(
                              v.string(),
                              v.description('SKU’s measurement unit.'),
                              v.metadata({ examples: ['un'] }),
                            ),
                            merchantName: v.pipe(
                              v.string(),
                              v.description(
                                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
                              ),
                              v.metadata({ examples: ['mySeller1'] }),
                            ),
                            offerings: v.pipe(
                              v.array(
                                v.pipe(
                                  v.object({
                                    id: v.pipe(
                                      v.string(),
                                      v.description('Service ID.'),
                                      v.metadata({ examples: ['5'] }),
                                    ),
                                    name: v.pipe(
                                      v.string(),
                                      v.description('Service name.'),
                                      v.metadata({ examples: ['1 year warranty'] }),
                                    ),
                                    price: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Service price. The last two digits are the cents.',
                                      ),
                                      v.metadata({ examples: [10000] }),
                                    ),
                                    type: v.pipe(
                                      v.string(),
                                      v.description('Type of the service.'),
                                      v.metadata({ examples: ['Warranty'] }),
                                    ),
                                  }),
                                  v.description(
                                    'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                                  ),
                                ),
                              ),
                              v.description(
                                'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                              ),
                              v.metadata({
                                examples: [
                                  [
                                    {
                                      id: '5',
                                      name: '1 year warranty',
                                      price: 10000,
                                      type: 'Warranty',
                                    },
                                  ],
                                ],
                              }),
                            ),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
                              ),
                              v.metadata({ examples: [67203] }),
                            ),
                            priceTags: v.pipe(
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.description('Promotions applied to the SKU.'),
                                  v.metadata({ examples: ['promotion 1'] }),
                                ),
                              ),
                              v.description('List with the promotions applied to the SKU.'),
                            ),
                            priceValidUntil: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
                              ),
                              v.metadata({ examples: ['2014-03-01T22:58:28.143'] }),
                            ),
                            quantity: v.pipe(
                              v.optional(v.pipe(v.number(), v.integer()), 0),
                              v.description(
                                'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                              ),
                              v.metadata({ examples: [1] }),
                            ),
                            requestIndex: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Position of this item in the original array (request).',
                              ),
                              v.metadata({ examples: [0] }),
                            ),
                            seller: v.pipe(
                              v.string(),
                              v.description(
                                'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
                              ),
                              v.metadata({ examples: ['1'] }),
                            ),
                            unitMultiplier: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('SKU unit multiplier. The default value is 1.'),
                              v.metadata({ examples: [1] }),
                            ),
                          }),
                          v.description('Contains the data about each SKU in the cart.'),
                        ),
                      ),
                      v.description('Contains the data about each SKU in the cart.'),
                      v.metadata({
                        examples: [
                          [
                            {
                              id: '2000037',
                              listPrice: 67203,
                              measurementUnit: 'un',
                              merchantName: 'mySeller1',
                              offerings: [
                                {
                                  id: '5',
                                  name: '1 year warranty',
                                  price: 10000,
                                  type: 'Warranty',
                                },
                              ],
                              price: 67203,
                              priceTags: [],
                              priceValidUntil: '2014-03-01T22:58:28.143',
                              quantity: 1,
                              requestIndex: 0,
                              seller: '1',
                              unitMultiplier: 1,
                            },
                          ],
                        ],
                      }),
                    ),
                    logisticsInfo: v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            deliveryChannels: v.pipe(
                              v.array(
                                v.pipe(
                                  v.object({
                                    id: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                                      ),
                                      v.metadata({ examples: ['pickup-in-point'] }),
                                    ),
                                    stockBalance: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Stock balance for the channel type selected in the previous field.',
                                      ),
                                      v.metadata({ examples: [20] }),
                                    ),
                                  }),
                                  v.description(
                                    'Object containing ID and stockbalance of each delivery channel.',
                                  ),
                                  v.metadata({ examples: [{ id: 'delivery', stockBalance: 179 }] }),
                                ),
                              ),
                              v.description('Array contains the stock balance for each channel.'),
                              v.metadata({
                                examples: [
                                  [
                                    { id: 'delivery', stockBalance: 179 },
                                    { id: 'pickup-in-point', stockBalance: 20 },
                                  ],
                                ],
                              }),
                            ),
                            itemIndex: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
                              ),
                              v.metadata({ examples: [0] }),
                            ),
                            quantity: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                              ),
                              v.metadata({ examples: [1] }),
                            ),
                            shipsTo: v.pipe(
                              v.array(
                                v.pipe(
                                  v.string(),
                                  v.description('Array of country codes'),
                                  v.metadata({ examples: ['BRA'] }),
                                ),
                              ),
                              v.description(
                                'ISO 3-digit code of the countries to where the SKU is delivered.',
                              ),
                              v.metadata({ examples: [['BRA', 'BOL']] }),
                            ),
                            slas: v.pipe(
                              v.array(
                                v.pipe(
                                  v.object({
                                    availableDeliveryWindows: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            endDateUtc: v.pipe(
                                              v.string(),
                                              v.description('End date of the delivery window.'),
                                              v.metadata({
                                                examples: ['2013-02-04T13:00:00+00:00'],
                                              }),
                                            ),
                                            price: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description(
                                                'Extra price for scheduled delivery. The last two digits are the cents.',
                                              ),
                                              v.metadata({ examples: [0] }),
                                            ),
                                            startDateUtc: v.pipe(
                                              v.string(),
                                              v.description('Start date of the delivery window.'),
                                              v.metadata({
                                                examples: ['2013-02-04T08:00:00+00:00'],
                                              }),
                                            ),
                                          }),
                                          v.description(
                                            'Object with delivery windows information.',
                                          ),
                                          v.metadata({
                                            examples: [
                                              {
                                                endDateUtc: '2013-02-04T13:00:00+00:00',
                                                price: 0,
                                                startDateUtc: '2013-02-04T08:00:00+00:00',
                                              },
                                            ],
                                          }),
                                        ),
                                      ),
                                      v.description(
                                        'Contains the delivery windows available for the SLA.',
                                      ),
                                      v.metadata({
                                        examples: [
                                          [
                                            {
                                              endDateUtc: '2013-02-04T13:00:00+00:00',
                                              price: 0,
                                              startDateUtc: '2013-02-04T08:00:00+00:00',
                                            },
                                            {
                                              endDateUtc: '2014-02-04T13:00:00+00:00',
                                              price: 100,
                                              startDateUtc: '2014-02-04T08:00:00+00:00',
                                            },
                                          ],
                                        ],
                                      }),
                                    ),
                                    deliveryChannel: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                                      ),
                                      v.metadata({ examples: ['pickup-in-point'] }),
                                    ),
                                    id: v.pipe(
                                      v.string(),
                                      v.description('Identifier of the delivery method.'),
                                      v.metadata({ examples: ['Curbside pickup'] }),
                                    ),
                                    name: v.pipe(
                                      v.string(),
                                      v.description('Name of the delivery method.'),
                                      v.metadata({ examples: ['Curbside pickup'] }),
                                    ),
                                    pickupStoreInfo: v.pipe(
                                      v.nullable(
                                        v.object({
                                          additionalInfo: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Description or extra information about the pickup point.',
                                            ),
                                            v.metadata({
                                              examples: ['Pick up your order at the cashier.'],
                                            }),
                                          ),
                                          address: v.pipe(
                                            v.object({
                                              addressId: v.pipe(
                                                v.string(),
                                                v.description('Identifies the pickup point.'),
                                                v.metadata({
                                                  examples: [
                                                    '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                                  ],
                                                }),
                                              ),
                                              addressType: v.pipe(
                                                v.string(),
                                                v.description('The possible value is pickup.'),
                                                v.metadata({ examples: ['pickup'] }),
                                              ),
                                              city: v.pipe(
                                                v.string(),
                                                v.description("Pickup point's city."),
                                                v.metadata({ examples: ['Rio de Janeiro'] }),
                                              ),
                                              complement: v.pipe(
                                                v.string(),
                                                v.description(
                                                  'Complement of the pickup point address.',
                                                ),
                                                v.metadata({ examples: ['2nd floor'] }),
                                              ),
                                              country: v.pipe(
                                                v.string(),
                                                v.description(
                                                  '3-digit ISO code of the country where the pickup point is located.',
                                                ),
                                                v.metadata({ examples: ['BRA'] }),
                                              ),
                                              geoCoordinates: v.pipe(
                                                v.array(
                                                  v.pipe(
                                                    v.number(),
                                                    v.description(
                                                      'Contains the geographic coordinates of the pickup point.',
                                                    ),
                                                    v.metadata({ examples: [25.401705] }),
                                                  ),
                                                ),
                                                v.description(
                                                  'Contains the geographic coordinates of the pickup point.',
                                                ),
                                                v.metadata({ examples: [[-49.334934, 25.401705]] }),
                                              ),
                                              neighborhood: v.pipe(
                                                v.string(),
                                                v.description(
                                                  'Neighborhood where the pickup point is located.',
                                                ),
                                                v.metadata({ examples: ['Botafogo'] }),
                                              ),
                                              number: v.pipe(
                                                v.string(),
                                                v.description(
                                                  'Address number of the pickup point.',
                                                ),
                                                v.metadata({ examples: ['100'] }),
                                              ),
                                              postalCode: v.pipe(
                                                v.string(),
                                                v.description(
                                                  'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                                                ),
                                                v.metadata({ examples: ['82320-040'] }),
                                              ),
                                              receiverName: v.pipe(
                                                v.nullable(v.string()),
                                                v.description(
                                                  'Name of the person who will receive the product. May be sent as `null`.',
                                                ),
                                                v.metadata({ examples: ['Juliana'] }),
                                              ),
                                              reference: v.pipe(
                                                v.nullable(v.string()),
                                                v.description(
                                                  'A reference for the pickup point address. ',
                                                ),
                                                v.metadata({
                                                  examples: ['Right next to the Unicorn statue.'],
                                                }),
                                              ),
                                              state: v.pipe(
                                                v.string(),
                                                v.description("Pickup point's state."),
                                                v.metadata({ examples: ['RJ'] }),
                                              ),
                                              street: v.pipe(
                                                v.string(),
                                                v.description(
                                                  'Street where the pickup point is located.',
                                                ),
                                                v.metadata({ examples: ['Rua Praia de Botafogo'] }),
                                              ),
                                            }),
                                            v.description('Address data of the pickup point.'),
                                            v.metadata({
                                              examples: [
                                                {
                                                  addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                                  addressType: 'pickup',
                                                  city: 'Curitiba',
                                                  complement: 'Loja 10',
                                                  country: 'BRA',
                                                  geoCoordinates: [49.334934, 25.401705],
                                                  neighborhood: 'Santa Felicidade',
                                                  number: '100',
                                                  postalCode: '82320-040',
                                                  receiverName: 'Juliana',
                                                  reference: 'Right next to the Unicorn statue.',
                                                  state: 'PR',
                                                  street: 'Rua Domingos Strapasson',
                                                },
                                              ],
                                            }),
                                          ),
                                          friendlyName: v.pipe(
                                            v.string(),
                                            v.description('Friendly name of the pickup point.'),
                                            v.metadata({ examples: ['Store ABC'] }),
                                          ),
                                          isPickupStore: v.pipe(
                                            v.boolean(),
                                            v.description('`true` if it is a pickup point.'),
                                            v.metadata({ examples: [true] }),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                                      ),
                                      v.metadata({
                                        examples: [
                                          {
                                            additionalInfo: '',
                                            address: {
                                              addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                              addressType: 'pickup',
                                              city: 'Curitiba',
                                              complement: 'Loja 10',
                                              country: 'BRA',
                                              geoCoordinates: [49.334934, 25.401705],
                                              neighborhood: 'Santa Felicidade',
                                              number: '100',
                                              postalCode: '82320-040',
                                              receiverName: 'Juliana',
                                              reference: 'Right next to the Unicorn statue.',
                                              state: 'PR',
                                              street: 'Rua Domingos Strapasson',
                                            },
                                            friendlyName: 'Santa Felicidade',
                                            isPickupStore: true,
                                          },
                                        ],
                                      }),
                                    ),
                                    price: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Delivery price. The two last digits are the cents.',
                                      ),
                                      v.metadata({ examples: [846] }),
                                    ),
                                    shippingEstimate: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                                      ),
                                      v.metadata({ examples: ['19bd'] }),
                                    ),
                                  }),
                                  v.description('Object with delivery methods information.'),
                                  v.metadata({
                                    examples: [
                                      {
                                        availableDeliveryWindows: [
                                          {
                                            endDateUtc: '2013-02-04T13:00:00+00:00',
                                            price: 0,
                                            startDateUtc: '2013-02-04T08:00:00+00:00',
                                          },
                                        ],
                                        deliveryChannel: 'pickup-in-point',
                                        id: 'Curbside pickup',
                                        name: 'Curbside pickup',
                                        pickupStoreInfo: {
                                          additionalInfo: '',
                                          address: {
                                            addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                            addressType: 'pickup',
                                            city: 'Curitiba',
                                            complement: 'Loja 10',
                                            country: 'BRA',
                                            geoCoordinates: [49.334934, 25.401705],
                                            neighborhood: 'Santa Felicidade',
                                            number: '100',
                                            postalCode: '82320-040',
                                            receiverName: 'Juliana',
                                            reference: 'Right next to the Unicorn statue.',
                                            state: 'PR',
                                            street: 'Rua Domingos Strapasson',
                                          },
                                          friendlyName: 'Santa Felicidade',
                                          isPickupStore: true,
                                        },
                                        price: 0,
                                        shippingEstimate: '0bd',
                                      },
                                    ],
                                  }),
                                ),
                              ),
                              v.description('Contains the available delivery methods.'),
                              v.metadata({
                                examples: [
                                  [
                                    {
                                      availableDeliveryWindows: [
                                        {
                                          endDateUtc: '2013-02-04T13:00:00+00:00',
                                          price: 0,
                                          startDateUtc: '2013-02-04T08:00:00+00:00',
                                        },
                                      ],
                                      deliveryChannel: 'pickup-in-point',
                                      id: 'Curbside pickup',
                                      name: 'Curbside pickup',
                                      pickupStoreInfo: {
                                        additionalInfo: '',
                                        address: {
                                          addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                          addressType: 'pickup',
                                          city: 'Curitiba',
                                          complement: 'Loja 10',
                                          country: 'BRA',
                                          geoCoordinates: [49.334934, 25.401705],
                                          neighborhood: 'Santa Felicidade',
                                          number: '100',
                                          postalCode: '82320-040',
                                          receiverName: 'Juliana',
                                          reference: 'Right next to the Unicorn statue.',
                                          state: 'PR',
                                          street: 'Rua Domingos Strapasson',
                                        },
                                        friendlyName: 'Santa Felicidade',
                                        isPickupStore: true,
                                      },
                                      price: 0,
                                      shippingEstimate: '0bd',
                                    },
                                  ],
                                ],
                              }),
                            ),
                            stockBalance: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Stock balance of the SKU.'),
                              v.metadata({ examples: [199] }),
                            ),
                          }),
                          v.description('An explanation about the purpose of this instance.'),
                          v.metadata({
                            examples: [
                              {
                                deliveryChannels: [
                                  { id: 'delivery', stockBalance: 179 },
                                  { id: 'pickup-in-point', stockBalance: 20 },
                                ],
                                itemIndex: 0,
                                quantity: 1,
                                shipsTo: ['BRA'],
                                slas: [
                                  {
                                    availableDeliveryWindows: [
                                      {
                                        endDateUtc: '2013-02-04T13:00:00+00:00',
                                        price: 0,
                                        startDateUtc: '2013-02-04T08:00:00+00:00',
                                      },
                                    ],
                                    deliveryChannel: 'pickup-in-point',
                                    id: 'Curbside pickup',
                                    name: 'Curbside pickup',
                                    pickupStoreInfo: {
                                      additionalInfo: '',
                                      address: {
                                        addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                        addressType: 'pickup',
                                        city: 'Curitiba',
                                        complement: 'Loja 10',
                                        country: 'BRA',
                                        geoCoordinates: [49.334934, 25.401705],
                                        neighborhood: 'Santa Felicidade',
                                        number: '100',
                                        postalCode: '82320-040',
                                        receiverName: null,
                                        reference: null,
                                        state: 'PR',
                                        street: 'Rua Domingos Strapasson',
                                      },
                                      friendlyName: 'Santa Felicidade',
                                      isPickupStore: true,
                                    },
                                    price: 0,
                                    shippingEstimate: '0bd',
                                  },
                                ],
                                stockBalance: 199,
                              },
                            ],
                          }),
                        ),
                      ),
                      v.description(
                        'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
                      ),
                      v.metadata({
                        examples: [
                          [
                            {
                              deliveryChannels: [
                                { id: 'delivery', stockBalance: 179 },
                                { id: 'pickup-in-point', stockBalance: 20 },
                              ],
                              itemIndex: 0,
                              quantity: 1,
                              shipsTo: ['BRA'],
                              slas: [
                                {
                                  availableDeliveryWindows: [
                                    {
                                      endDateUtc: '2013-02-04T13:00:00+00:00',
                                      price: 0,
                                      startDateUtc: '2013-02-04T08:00:00+00:00',
                                    },
                                  ],
                                  deliveryChannel: 'pickup-in-point',
                                  id: 'Curbside pickup',
                                  name: 'Curbside pickup',
                                  pickupStoreInfo: {
                                    additionalInfo: '',
                                    address: {
                                      addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                      addressType: 'pickup',
                                      city: 'Curitiba',
                                      complement: 'Loja 10',
                                      country: 'BRA',
                                      geoCoordinates: [49.334934, 25.401705],
                                      neighborhood: 'Santa Felicidade',
                                      number: '100',
                                      postalCode: '82320-040',
                                      receiverName: null,
                                      reference: null,
                                      state: 'PR',
                                      street: 'Rua Domingos Strapasson',
                                    },
                                    friendlyName: 'Santa Felicidade',
                                    isPickupStore: true,
                                  },
                                  price: 0,
                                  shippingEstimate: '0bd',
                                },
                              ],
                              stockBalance: 199,
                            },
                          ],
                        ],
                      }),
                    ),
                    postalCode: v.pipe(
                      v.string(),
                      v.description(
                        'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                      ),
                      v.metadata({ examples: ['80250000'] }),
                    ),
                  }),
                  v.description('Expected response body of fulfillment simulation'),
                  v.metadata({
                    examples: [
                      {
                        country: 'BRA',
                        items: [
                          {
                            id: '2000037',
                            listPrice: 67203,
                            measurementUnit: 'un',
                            merchantName: 'mySeller1',
                            offerings: [
                              { id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' },
                            ],
                            price: 67203,
                            priceTags: [],
                            priceValidUntil: '2014-03-01T22:58:28.143',
                            quantity: 1,
                            requestIndex: 0,
                            seller: '1',
                            unitMultiplier: 1,
                          },
                        ],
                        logisticsInfo: [
                          {
                            deliveryChannels: [
                              { id: 'delivery', stockBalance: 179 },
                              { id: 'pickup-in-point', stockBalance: 20 },
                            ],
                            itemIndex: 0,
                            quantity: 1,
                            shipsTo: ['BRA'],
                            slas: [
                              {
                                availableDeliveryWindows: [
                                  {
                                    endDateUtc: '2013-02-04T13:00:00+00:00',
                                    price: 0,
                                    startDateUtc: '2013-02-04T08:00:00+00:00',
                                  },
                                ],
                                deliveryChannel: 'pickup-in-point',
                                id: 'Curbside pickup',
                                name: 'Curbside pickup',
                                pickupStoreInfo: {
                                  additionalInfo: '',
                                  address: {
                                    addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                    addressType: 'pickup',
                                    city: 'Curitiba',
                                    complement: 'Loja 10',
                                    country: 'BRA',
                                    geoCoordinates: [49.334934, 25.401705],
                                    neighborhood: 'Santa Felicidade',
                                    number: '100',
                                    postalCode: '82320-040',
                                    receiverName: 'Juliana',
                                    reference: 'Next to the unicorn statue',
                                    state: 'PR',
                                    street: 'Rua Domingos Strapasson',
                                  },
                                  friendlyName: 'Santa Felicidade',
                                  isPickupStore: true,
                                },
                                price: 0,
                                shippingEstimate: '0bd',
                              },
                            ],
                            stockBalance: 199,
                          },
                        ],
                        postalCode: '80250000',
                      },
                    ],
                  }),
                ),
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
    validator(
      'param',
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceexample.externalseller.com'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator(
      'json',
      v.object({
        country: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            ),
            v.metadata({ examples: ['USA'] }),
          ),
        ),
        geoCoordinates: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['00.00000000'] }))),
            v.description(
              'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
            ),
          ),
        ),
        items: v.optional(
          v.pipe(v.array(FulfillmentItemSchema), v.description('Array containing the cart items.')),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description(
            'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
          ),
          v.metadata({ examples: ['12345678'] }),
        ),
        sc: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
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
    validator(
      'param',
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://marketplaceexample.externalseller.com'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-length': v.pipe(v.string(), v.metadata({ examples: ['2183'] })),
        authorization: v.pipe(
          v.string(),
          v.metadata({ examples: ['VTEX key="appKey" token="appToken"'] }),
        ),
        'x-vtex-api-appkey': v.pipe(v.string(), v.metadata({ examples: ['appKey'] })),
        'x-vtex-api-apptoken': v.pipe(v.string(), v.metadata({ examples: ['appToken'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'accept-enconding': v.pipe(v.string(), v.metadata({ examples: ['gzip, deflate'] })),
        'x-vtex-operation-id': v.pipe(
          v.string(),
          v.metadata({ examples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'] }),
        ),
        'x-forwarded-proto': v.pipe(v.string(), v.metadata({ examples: ['https'] })),
        'x-forwarded-for': v.pipe(
          v.string(),
          v.metadata({ examples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'] }),
        ),
        'x-vtex-cache-client-bypass': v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        traceparent: v.pipe(
          v.string(),
          v.metadata({ examples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'] }),
        ),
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
    validator(
      'param',
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceexample.externalseller.com'] }),
        ),
        orderId: v.optional(v.string(), '1138342255777-01'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator(
      'json',
      v.object({
        marketplaceOrderId: v.pipe(
          v.optional(v.string(), '1138342255777-01'),
          v.description(
            'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
          ),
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
    validator(
      'param',
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://marketplaceexample.externalseller.com'] }),
        ),
        sellerOrderId: v.pipe(v.string(), v.metadata({ examples: ['00-1268540501456-01'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        marketplaceOrderId: v.pipe(
          v.string(),
          v.description(
            'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
          ),
          v.metadata({ examples: ['1138342255777-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
