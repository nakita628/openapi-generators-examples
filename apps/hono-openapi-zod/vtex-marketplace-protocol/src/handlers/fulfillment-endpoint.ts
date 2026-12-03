import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z
                  .object({
                    country: z
                      .string()
                      .meta({
                        description:
                          'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
                        examples: ['BRA'],
                      }),
                    items: z
                      .array(
                        z
                          .object({
                            id: z.string().meta({ description: 'SKU ID', examples: ['2000037'] }),
                            listPrice: z
                              .int()
                              .meta({
                                description:
                                  'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
                                examples: [67203],
                              }),
                            measurementUnit: z
                              .string()
                              .meta({ description: 'SKU’s measurement unit.', examples: ['un'] }),
                            merchantName: z
                              .string()
                              .meta({
                                description:
                                  'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
                                examples: ['mySeller1'],
                              }),
                            offerings: z
                              .array(
                                z
                                  .object({
                                    id: z
                                      .string()
                                      .meta({ description: 'Service ID.', examples: ['5'] }),
                                    name: z
                                      .string()
                                      .meta({
                                        description: 'Service name.',
                                        examples: ['1 year warranty'],
                                      }),
                                    price: z
                                      .int()
                                      .meta({
                                        description:
                                          'Service price. The last two digits are the cents.',
                                        examples: [10000],
                                      }),
                                    type: z
                                      .string()
                                      .meta({
                                        description: 'Type of the service.',
                                        examples: ['Warranty'],
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                                  }),
                              )
                              .meta({
                                description:
                                  'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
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
                            price: z
                              .int()
                              .meta({
                                description:
                                  'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
                                examples: [67203],
                              }),
                            priceTags: z
                              .array(
                                z
                                  .string()
                                  .meta({
                                    description: 'Promotions applied to the SKU.',
                                    examples: ['promotion 1'],
                                  }),
                              )
                              .meta({
                                description: 'List with the promotions applied to the SKU.',
                              }),
                            priceValidUntil: z
                              .string()
                              .nullable()
                              .meta({
                                description:
                                  'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
                                examples: ['2014-03-01T22:58:28.143'],
                              }),
                            quantity: z
                              .int()
                              .default(0)
                              .meta({
                                description:
                                  'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                                examples: [1],
                              }),
                            requestIndex: z
                              .int()
                              .meta({
                                description:
                                  'Position of this item in the original array (request).',
                                examples: [0],
                              }),
                            seller: z
                              .string()
                              .meta({
                                description:
                                  'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
                                examples: ['1'],
                              }),
                            unitMultiplier: z
                              .int()
                              .meta({
                                description: 'SKU unit multiplier. The default value is 1.',
                                examples: [1],
                              }),
                          })
                          .meta({ description: 'Contains the data about each SKU in the cart.' }),
                      )
                      .meta({
                        description: 'Contains the data about each SKU in the cart.',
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
                    logisticsInfo: z
                      .array(
                        z
                          .object({
                            deliveryChannels: z
                              .array(
                                z
                                  .object({
                                    id: z
                                      .string()
                                      .meta({
                                        description:
                                          'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                                        examples: ['pickup-in-point'],
                                      }),
                                    stockBalance: z
                                      .int()
                                      .meta({
                                        description:
                                          'Stock balance for the channel type selected in the previous field.',
                                        examples: [20],
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Object containing ID and stockbalance of each delivery channel.',
                                    examples: [{ id: 'delivery', stockBalance: 179 }],
                                  }),
                              )
                              .meta({
                                description: 'Array contains the stock balance for each channel.',
                                examples: [
                                  [
                                    { id: 'delivery', stockBalance: 179 },
                                    { id: 'pickup-in-point', stockBalance: 20 },
                                  ],
                                ],
                              }),
                            itemIndex: z
                              .int()
                              .meta({
                                description:
                                  'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
                                examples: [0],
                              }),
                            quantity: z
                              .int()
                              .meta({
                                description:
                                  'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                                examples: [1],
                              }),
                            shipsTo: z
                              .array(
                                z
                                  .string()
                                  .meta({
                                    description: 'Array of country codes',
                                    examples: ['BRA'],
                                  }),
                              )
                              .meta({
                                description:
                                  'ISO 3-digit code of the countries to where the SKU is delivered.',
                                examples: [['BRA', 'BOL']],
                              }),
                            slas: z
                              .array(
                                z
                                  .object({
                                    availableDeliveryWindows: z
                                      .array(
                                        z
                                          .object({
                                            endDateUtc: z
                                              .string()
                                              .meta({
                                                description: 'End date of the delivery window.',
                                                examples: ['2013-02-04T13:00:00+00:00'],
                                              }),
                                            price: z
                                              .int()
                                              .meta({
                                                description:
                                                  'Extra price for scheduled delivery. The last two digits are the cents.',
                                                examples: [0],
                                              }),
                                            startDateUtc: z
                                              .string()
                                              .meta({
                                                description: 'Start date of the delivery window.',
                                                examples: ['2013-02-04T08:00:00+00:00'],
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Object with delivery windows information.',
                                            examples: [
                                              {
                                                endDateUtc: '2013-02-04T13:00:00+00:00',
                                                price: 0,
                                                startDateUtc: '2013-02-04T08:00:00+00:00',
                                              },
                                            ],
                                          }),
                                      )
                                      .meta({
                                        description:
                                          'Contains the delivery windows available for the SLA.',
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
                                    deliveryChannel: z
                                      .string()
                                      .meta({
                                        description:
                                          'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                                        examples: ['pickup-in-point'],
                                      }),
                                    id: z
                                      .string()
                                      .meta({
                                        description: 'Identifier of the delivery method.',
                                        examples: ['Curbside pickup'],
                                      }),
                                    name: z
                                      .string()
                                      .meta({
                                        description: 'Name of the delivery method.',
                                        examples: ['Curbside pickup'],
                                      }),
                                    pickupStoreInfo: z
                                      .object({
                                        additionalInfo: z
                                          .string()
                                          .meta({
                                            description:
                                              'Description or extra information about the pickup point.',
                                            examples: ['Pick up your order at the cashier.'],
                                          }),
                                        address: z
                                          .object({
                                            addressId: z
                                              .string()
                                              .meta({
                                                description: 'Identifies the pickup point.',
                                                examples: ['548304ed-dd40-4416-b12b-4b32bfa7b1e0'],
                                              }),
                                            addressType: z
                                              .string()
                                              .meta({
                                                description: 'The possible value is pickup.',
                                                examples: ['pickup'],
                                              }),
                                            city: z
                                              .string()
                                              .meta({
                                                description: "Pickup point's city.",
                                                examples: ['Rio de Janeiro'],
                                              }),
                                            complement: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Complement of the pickup point address.',
                                                examples: ['2nd floor'],
                                              }),
                                            country: z
                                              .string()
                                              .meta({
                                                description:
                                                  '3-digit ISO code of the country where the pickup point is located.',
                                                examples: ['BRA'],
                                              }),
                                            geoCoordinates: z
                                              .array(
                                                z
                                                  .number()
                                                  .meta({
                                                    description:
                                                      'Contains the geographic coordinates of the pickup point.',
                                                    examples: [25.401705],
                                                  }),
                                              )
                                              .meta({
                                                description:
                                                  'Contains the geographic coordinates of the pickup point.',
                                                examples: [[-49.334934, 25.401705]],
                                              }),
                                            neighborhood: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Neighborhood where the pickup point is located.',
                                                examples: ['Botafogo'],
                                              }),
                                            number: z
                                              .string()
                                              .meta({
                                                description: 'Address number of the pickup point.',
                                                examples: ['100'],
                                              }),
                                            postalCode: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                                                examples: ['82320-040'],
                                              }),
                                            receiverName: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description:
                                                  'Name of the person who will receive the product. May be sent as `null`.',
                                                examples: ['Juliana'],
                                              }),
                                            reference: z
                                              .string()
                                              .nullable()
                                              .meta({
                                                description:
                                                  'A reference for the pickup point address. ',
                                                examples: ['Right next to the Unicorn statue.'],
                                              }),
                                            state: z
                                              .string()
                                              .meta({
                                                description: "Pickup point's state.",
                                                examples: ['RJ'],
                                              }),
                                            street: z
                                              .string()
                                              .meta({
                                                description:
                                                  'Street where the pickup point is located.',
                                                examples: ['Rua Praia de Botafogo'],
                                              }),
                                          })
                                          .meta({
                                            description: 'Address data of the pickup point.',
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
                                        friendlyName: z
                                          .string()
                                          .meta({
                                            description: 'Friendly name of the pickup point.',
                                            examples: ['Store ABC'],
                                          }),
                                        isPickupStore: z
                                          .boolean()
                                          .meta({
                                            description: '`true` if it is a pickup point.',
                                            examples: [true],
                                          }),
                                      })
                                      .nullable()
                                      .meta({
                                        description:
                                          'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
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
                                    price: z
                                      .int()
                                      .meta({
                                        description:
                                          'Delivery price. The two last digits are the cents.',
                                        examples: [846],
                                      }),
                                    shippingEstimate: z
                                      .string()
                                      .meta({
                                        description:
                                          'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                                        examples: ['19bd'],
                                      }),
                                  })
                                  .meta({
                                    description: 'Object with delivery methods information.',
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
                              )
                              .meta({
                                description: 'Contains the available delivery methods.',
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
                            stockBalance: z
                              .int()
                              .meta({ description: 'Stock balance of the SKU.', examples: [199] }),
                          })
                          .meta({
                            description: 'An explanation about the purpose of this instance.',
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
                      )
                      .meta({
                        description:
                          'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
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
                    postalCode: z
                      .string()
                      .meta({
                        description:
                          'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                        examples: ['80250000'],
                      }),
                  })
                  .meta({
                    description: 'Expected response body of fulfillment simulation',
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
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['marketplaceexample.externalseller.com'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        country: z
          .string()
          .meta({
            description:
              'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            examples: ['USA'],
          })
          .exactOptional(),
        geoCoordinates: z
          .array(z.string().meta({ examples: ['00.00000000'] }))
          .meta({
            description:
              'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
          })
          .exactOptional(),
        items: z
          .array(FulfillmentItemSchema)
          .meta({ description: 'Array containing the cart items.' })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({
            description:
              'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            examples: ['12345678'],
          }),
        sc: z
          .string()
          .meta({
            description:
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
            examples: ['1'],
          })
          .exactOptional(),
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
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['https://marketplaceexample.externalseller.com'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-length': z.string().meta({ examples: ['2183'] }),
        authorization: z.string().meta({ examples: ['VTEX key="appKey" token="appToken"'] }),
        'x-vtex-api-appkey': z.string().meta({ examples: ['appKey'] }),
        'x-vtex-api-apptoken': z.string().meta({ examples: ['appToken'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'accept-enconding': z.string().meta({ examples: ['gzip, deflate'] }),
        'x-vtex-operation-id': z
          .string()
          .meta({ examples: ['8032114b-63e9-4e64-b30c-f7afcf676d7a'] }),
        'x-forwarded-proto': z.string().meta({ examples: ['https'] }),
        'x-forwarded-for': z
          .string()
          .meta({ examples: ['179.35.30.186, 130.176.35.67, 172.16.247.49'] }),
        'x-vtex-cache-client-bypass': z.string().meta({ examples: ['1'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        traceparent: z
          .string()
          .meta({ examples: ['00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00'] }),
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
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['marketplaceexample.externalseller.com'] }),
        orderId: z.string().default('1138342255777-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        marketplaceOrderId: z
          .string()
          .default('1138342255777-01')
          .meta({
            description:
              'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
          }),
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
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['https://marketplaceexample.externalseller.com'] }),
        sellerOrderId: z.string().meta({ examples: ['00-1268540501456-01'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        marketplaceOrderId: z
          .string()
          .meta({
            description:
              'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
            examples: ['1138342255777-01'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
