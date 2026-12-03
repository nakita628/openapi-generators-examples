import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    country: Schema.String.annotate({
                      description:
                        'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
                      jsonSchemaExamples: ['BRA'],
                    }),
                    items: Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({
                          description: 'SKU ID',
                          jsonSchemaExamples: ['2000037'],
                        }),
                        listPrice: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
                          jsonSchemaExamples: [67203],
                        }),
                        measurementUnit: Schema.String.annotate({
                          description: 'SKU’s measurement unit.',
                          jsonSchemaExamples: ['un'],
                        }),
                        merchantName: Schema.String.annotate({
                          description:
                            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
                          jsonSchemaExamples: ['mySeller1'],
                        }),
                        offerings: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              description: 'Service ID.',
                              jsonSchemaExamples: ['5'],
                            }),
                            name: Schema.String.annotate({
                              description: 'Service name.',
                              jsonSchemaExamples: ['1 year warranty'],
                            }),
                            price: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Service price. The last two digits are the cents.',
                              jsonSchemaExamples: [10000],
                            }),
                            type: Schema.String.annotate({
                              description: 'Type of the service.',
                              jsonSchemaExamples: ['Warranty'],
                            }),
                          }).annotate({
                            description:
                              'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                          }),
                        ).annotate({
                          description:
                            'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                          jsonSchemaExamples: [
                            [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
                          ],
                        }),
                        price: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
                          jsonSchemaExamples: [67203],
                        }),
                        priceTags: Schema.Array(
                          Schema.String.annotate({
                            description: 'Promotions applied to the SKU.',
                            jsonSchemaExamples: ['promotion 1'],
                          }),
                        ).annotate({ description: 'List with the promotions applied to the SKU.' }),
                        priceValidUntil: Schema.NullOr(Schema.String).annotate({
                          description:
                            'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
                          jsonSchemaExamples: ['2014-03-01T22:58:28.143'],
                        }),
                        quantity: Schema.Number.check(Schema.isInt())
                          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                          .annotate({
                            description:
                              'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                            jsonSchemaExamples: [1],
                          }),
                        requestIndex: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Position of this item in the original array (request).',
                          jsonSchemaExamples: [0],
                        }),
                        seller: Schema.String.annotate({
                          description:
                            'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
                          jsonSchemaExamples: ['1'],
                        }),
                        unitMultiplier: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'SKU unit multiplier. The default value is 1.',
                          jsonSchemaExamples: [1],
                        }),
                      }).annotate({ description: 'Contains the data about each SKU in the cart.' }),
                    ).annotate({
                      description: 'Contains the data about each SKU in the cart.',
                      jsonSchemaExamples: [
                        [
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
                      ],
                    }),
                    logisticsInfo: Schema.Array(
                      Schema.Struct({
                        deliveryChannels: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({
                              description:
                                'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                              jsonSchemaExamples: ['pickup-in-point'],
                            }),
                            stockBalance: Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Stock balance for the channel type selected in the previous field.',
                              jsonSchemaExamples: [20],
                            }),
                          }).annotate({
                            description:
                              'Object containing ID and stockbalance of each delivery channel.',
                            jsonSchemaExamples: [{ id: 'delivery', stockBalance: 179 }],
                          }),
                        ).annotate({
                          description: 'Array contains the stock balance for each channel.',
                          jsonSchemaExamples: [
                            [
                              { id: 'delivery', stockBalance: 179 },
                              { id: 'pickup-in-point', stockBalance: 20 },
                            ],
                          ],
                        }),
                        itemIndex: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
                          jsonSchemaExamples: [0],
                        }),
                        quantity: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                          jsonSchemaExamples: [1],
                        }),
                        shipsTo: Schema.Array(
                          Schema.String.annotate({
                            description: 'Array of country codes',
                            jsonSchemaExamples: ['BRA'],
                          }),
                        ).annotate({
                          description:
                            'ISO 3-digit code of the countries to where the SKU is delivered.',
                          jsonSchemaExamples: [['BRA', 'BOL']],
                        }),
                        slas: Schema.Array(
                          Schema.Struct({
                            availableDeliveryWindows: Schema.Array(
                              Schema.Struct({
                                endDateUtc: Schema.String.annotate({
                                  description: 'End date of the delivery window.',
                                  jsonSchemaExamples: ['2013-02-04T13:00:00+00:00'],
                                }),
                                price: Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Extra price for scheduled delivery. The last two digits are the cents.',
                                  jsonSchemaExamples: [0],
                                }),
                                startDateUtc: Schema.String.annotate({
                                  description: 'Start date of the delivery window.',
                                  jsonSchemaExamples: ['2013-02-04T08:00:00+00:00'],
                                }),
                              }).annotate({
                                description: 'Object with delivery windows information.',
                                jsonSchemaExamples: [
                                  {
                                    endDateUtc: '2013-02-04T13:00:00+00:00',
                                    price: 0,
                                    startDateUtc: '2013-02-04T08:00:00+00:00',
                                  },
                                ],
                              }),
                            ).annotate({
                              description: 'Contains the delivery windows available for the SLA.',
                              jsonSchemaExamples: [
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
                            deliveryChannel: Schema.String.annotate({
                              description:
                                'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                              jsonSchemaExamples: ['pickup-in-point'],
                            }),
                            id: Schema.String.annotate({
                              description: 'Identifier of the delivery method.',
                              jsonSchemaExamples: ['Curbside pickup'],
                            }),
                            name: Schema.String.annotate({
                              description: 'Name of the delivery method.',
                              jsonSchemaExamples: ['Curbside pickup'],
                            }),
                            pickupStoreInfo: Schema.NullOr(
                              Schema.Struct({
                                additionalInfo: Schema.String.annotate({
                                  description:
                                    'Description or extra information about the pickup point.',
                                  jsonSchemaExamples: ['Pick up your order at the cashier.'],
                                }),
                                address: Schema.Struct({
                                  addressId: Schema.String.annotate({
                                    description: 'Identifies the pickup point.',
                                    jsonSchemaExamples: ['548304ed-dd40-4416-b12b-4b32bfa7b1e0'],
                                  }),
                                  addressType: Schema.String.annotate({
                                    description: 'The possible value is pickup.',
                                    jsonSchemaExamples: ['pickup'],
                                  }),
                                  city: Schema.String.annotate({
                                    description: "Pickup point's city.",
                                    jsonSchemaExamples: ['Rio de Janeiro'],
                                  }),
                                  complement: Schema.String.annotate({
                                    description: 'Complement of the pickup point address.',
                                    jsonSchemaExamples: ['2nd floor'],
                                  }),
                                  country: Schema.String.annotate({
                                    description:
                                      '3-digit ISO code of the country where the pickup point is located.',
                                    jsonSchemaExamples: ['BRA'],
                                  }),
                                  geoCoordinates: Schema.Array(
                                    Schema.Number.annotate({
                                      description:
                                        'Contains the geographic coordinates of the pickup point.',
                                      jsonSchemaExamples: [25.401705],
                                    }),
                                  ).annotate({
                                    description:
                                      'Contains the geographic coordinates of the pickup point.',
                                    jsonSchemaExamples: [[-49.334934, 25.401705]],
                                  }),
                                  neighborhood: Schema.String.annotate({
                                    description: 'Neighborhood where the pickup point is located.',
                                    jsonSchemaExamples: ['Botafogo'],
                                  }),
                                  number: Schema.String.annotate({
                                    description: 'Address number of the pickup point.',
                                    jsonSchemaExamples: ['100'],
                                  }),
                                  postalCode: Schema.String.annotate({
                                    description:
                                      'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                                    jsonSchemaExamples: ['82320-040'],
                                  }),
                                  receiverName: Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Name of the person who will receive the product. May be sent as `null`.',
                                    jsonSchemaExamples: ['Juliana'],
                                  }),
                                  reference: Schema.NullOr(Schema.String).annotate({
                                    description: 'A reference for the pickup point address. ',
                                    jsonSchemaExamples: ['Right next to the Unicorn statue.'],
                                  }),
                                  state: Schema.String.annotate({
                                    description: "Pickup point's state.",
                                    jsonSchemaExamples: ['RJ'],
                                  }),
                                  street: Schema.String.annotate({
                                    description: 'Street where the pickup point is located.',
                                    jsonSchemaExamples: ['Rua Praia de Botafogo'],
                                  }),
                                }).annotate({
                                  description: 'Address data of the pickup point.',
                                  jsonSchemaExamples: [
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
                                friendlyName: Schema.String.annotate({
                                  description: 'Friendly name of the pickup point.',
                                  jsonSchemaExamples: ['Store ABC'],
                                }),
                                isPickupStore: Schema.Boolean.annotate({
                                  description: '`true` if it is a pickup point.',
                                  jsonSchemaExamples: [true],
                                }),
                              }),
                            ).annotate({
                              description:
                                'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                              jsonSchemaExamples: [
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
                            price: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Delivery price. The two last digits are the cents.',
                              jsonSchemaExamples: [846],
                            }),
                            shippingEstimate: Schema.String.annotate({
                              description:
                                'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                              jsonSchemaExamples: ['19bd'],
                            }),
                          }).annotate({
                            description: 'Object with delivery methods information.',
                            jsonSchemaExamples: [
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
                        ).annotate({
                          description: 'Contains the available delivery methods.',
                          jsonSchemaExamples: [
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
                        stockBalance: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Stock balance of the SKU.',
                          jsonSchemaExamples: [199],
                        }),
                      }).annotate({
                        description: 'An explanation about the purpose of this instance.',
                        jsonSchemaExamples: [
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
                    ).annotate({
                      description:
                        'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
                      jsonSchemaExamples: [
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
                    postalCode: Schema.String.annotate({
                      description:
                        'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                      jsonSchemaExamples: ['80250000'],
                    }),
                  }).annotate({
                    description: 'Expected response body of fulfillment simulation',
                    jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceexample.externalseller.com'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
              jsonSchemaExamples: ['USA'],
            }),
          ),
          geoCoordinates: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['00.00000000'] })).annotate({
              description:
                'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(FulfillmentItemSchema).annotate({
              description: 'Array containing the cart items.',
            }),
          ),
          postalCode: Schema.String.annotate({
            description:
              'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            jsonSchemaExamples: ['12345678'],
          }),
          sc: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['https://marketplaceexample.externalseller.com'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-length': Schema.String.annotate({ jsonSchemaExamples: ['2183'] }),
          authorization: Schema.String.annotate({
            jsonSchemaExamples: ['VTEX key="appKey" token="appToken"'],
          }),
          'x-vtex-api-appkey': Schema.String.annotate({ jsonSchemaExamples: ['appKey'] }),
          'x-vtex-api-apptoken': Schema.String.annotate({ jsonSchemaExamples: ['appToken'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'accept-enconding': Schema.String.annotate({ jsonSchemaExamples: ['gzip, deflate'] }),
          'x-vtex-operation-id': Schema.String.annotate({
            jsonSchemaExamples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'],
          }),
          'x-forwarded-proto': Schema.String.annotate({ jsonSchemaExamples: ['https'] }),
          'x-forwarded-for': Schema.String.annotate({
            jsonSchemaExamples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'],
          }),
          'x-vtex-cache-client-bypass': Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          traceparent: Schema.String.annotate({
            jsonSchemaExamples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderPlacementSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceexample.externalseller.com'],
          }),
          orderId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1138342255777-01')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceOrderId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1138342255777-01')),
          ).annotate({
            description:
              'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['https://marketplaceexample.externalseller.com'],
          }),
          sellerOrderId: Schema.String.annotate({ jsonSchemaExamples: ['00-1268540501456-01'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceOrderId: Schema.String.annotate({
            description:
              'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
            jsonSchemaExamples: ['1138342255777-01'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
