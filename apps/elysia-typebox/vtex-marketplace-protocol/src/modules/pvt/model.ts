import { t, type UnwrapSchema } from 'elysia'
import { FulfillmentItemSchema } from '../../components/schemas'

export const PvtModel = {
  fulfillmentSimulationParams: t.Object({
    marketplaceServicesEndpoint: t.String({ example: 'marketplaceexample.externalseller.com' }),
  }),
  fulfillmentSimulationHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  fulfillmentSimulationBody: t.Object({
    country: t.Optional(
      t.String({
        example: 'USA',
        description:
          'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
      }),
    ),
    geoCoordinates: t.Optional(
      t.Array(t.String({ example: '00.00000000' }), {
        description:
          'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
      }),
    ),
    items: t.Optional(
      t.Array(FulfillmentItemSchema, { description: 'Array containing the cart items.' }),
    ),
    postalCode: t.String({
      example: '12345678',
      description:
        'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
    }),
    sc: t.Optional(
      t.String({
        example: '1',
        description:
          'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
      }),
    ),
  }),
  fulfillmentSimulationResponse200: t.Object(
    {
      country: t.String({
        example: 'BRA',
        title: 'Country',
        description:
          'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
      }),
      items: t.Array(
        t.Object(
          {
            id: t.String({ example: '2000037', title: 'id', description: 'SKU ID' }),
            listPrice: t.Integer({
              maximum: 9007199254740991,
              example: 67203,
              title: 'listPrice',
              description:
                'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
            }),
            measurementUnit: t.String({
              example: 'un',
              title: 'measurementUnit',
              description: 'SKU’s measurement unit.',
            }),
            merchantName: t.String({
              example: 'mySeller1',
              title: 'merchantName',
              description:
                'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
            }),
            offerings: t.Array(
              t.Object(
                {
                  id: t.String({ example: '5', title: 'id', description: 'Service ID.' }),
                  name: t.String({
                    example: '1 year warranty',
                    title: 'name',
                    description: 'Service name.',
                  }),
                  price: t.Integer({
                    maximum: 9007199254740991,
                    example: 10000,
                    title: 'price',
                    description: 'Service price. The last two digits are the cents.',
                  }),
                  type: t.String({
                    example: 'Warranty',
                    title: 'type',
                    description: 'Type of the service.',
                  }),
                },
                {
                  title: 'offerings',
                  description:
                    'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                },
              ),
              {
                example: [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
                title: 'offerings',
                description:
                  'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
              },
            ),
            price: t.Integer({
              maximum: 9007199254740991,
              example: 67203,
              title: 'price',
              description:
                'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
            }),
            priceTags: t.Array(
              t.String({
                example: 'promotion 1',
                title: 'priceTags',
                description: 'Promotions applied to the SKU.',
              }),
              { title: 'priceTags', description: 'List with the promotions applied to the SKU.' },
            ),
            priceValidUntil: t.Union([
              t.String({
                example: '2014-03-01T22:58:28.143',
                title: 'priceValidUntil',
                description:
                  'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
              }),
              t.Null(),
            ]),
            quantity: t.Integer({
              maximum: 9007199254740991,
              example: 1,
              title: 'quantity',
              description:
                'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
              default: 0,
            }),
            requestIndex: t.Integer({
              maximum: 9007199254740991,
              example: 0,
              title: 'requestIndex',
              description: 'Position of this item in the original array (request).',
            }),
            seller: t.String({
              example: '1',
              title: 'seller',
              description:
                'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
            }),
            unitMultiplier: t.Integer({
              maximum: 9007199254740991,
              example: 1,
              title: 'unitMultiplier',
              description: 'SKU unit multiplier. The default value is 1.',
            }),
          },
          { title: 'Items', description: 'Contains the data about each SKU in the cart.' },
        ),
        {
          example: [
            {
              id: '2000037',
              listPrice: 67203,
              measurementUnit: 'un',
              merchantName: 'mySeller1',
              offerings: [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
              price: 67203,
              priceTags: [],
              priceValidUntil: '2014-03-01T22:58:28.143',
              quantity: 1,
              requestIndex: 0,
              seller: '1',
              unitMultiplier: 1,
            },
          ],
          title: 'Items',
          description: 'Contains the data about each SKU in the cart.',
        },
      ),
      logisticsInfo: t.Array(
        t.Object(
          {
            deliveryChannels: t.Array(
              t.Object(
                {
                  id: t.String({
                    example: 'pickup-in-point',
                    title: 'id',
                    description:
                      'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                  }),
                  stockBalance: t.Integer({
                    maximum: 9007199254740991,
                    example: 20,
                    title: 'stockBalance',
                    description:
                      'Stock balance for the channel type selected in the previous field.',
                  }),
                },
                {
                  example: { id: 'delivery', stockBalance: 179 },
                  title: 'deliveryChannels',
                  description: 'Object containing ID and stockbalance of each delivery channel.',
                },
              ),
              {
                example: [
                  { id: 'delivery', stockBalance: 179 },
                  { id: 'pickup-in-point', stockBalance: 20 },
                ],
                title: 'deliveryChannels',
                description: 'Array contains the stock balance for each channel.',
              },
            ),
            itemIndex: t.Integer({
              maximum: 9007199254740991,
              example: 0,
              title: 'itemIndex',
              description:
                'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
            }),
            quantity: t.Integer({
              maximum: 9007199254740991,
              example: 1,
              title: 'quantity',
              description:
                'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
            }),
            shipsTo: t.Array(
              t.String({ example: 'BRA', title: 'shipsTo', description: 'Array of country codes' }),
              {
                example: ['BRA', 'BOL'],
                title: 'shipsTo',
                description: 'ISO 3-digit code of the countries to where the SKU is delivered.',
              },
            ),
            slas: t.Array(
              t.Object(
                {
                  availableDeliveryWindows: t.Array(
                    t.Object(
                      {
                        endDateUtc: t.String({
                          example: '2013-02-04T13:00:00+00:00',
                          title: 'endDateUtc',
                          description: 'End date of the delivery window.',
                        }),
                        price: t.Integer({
                          maximum: 9007199254740991,
                          example: 0,
                          title: 'price',
                          description:
                            'Extra price for scheduled delivery. The last two digits are the cents.',
                        }),
                        startDateUtc: t.String({
                          example: '2013-02-04T08:00:00+00:00',
                          title: 'startDateUtc',
                          description: 'Start date of the delivery window.',
                        }),
                      },
                      {
                        example: {
                          endDateUtc: '2013-02-04T13:00:00+00:00',
                          price: 0,
                          startDateUtc: '2013-02-04T08:00:00+00:00',
                        },
                        title: 'availableDeliveryWindows',
                        description: 'Object with delivery windows information.',
                      },
                    ),
                    {
                      example: [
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
                      title: 'availableDeliveryWindows',
                      description: 'Contains the delivery windows available for the SLA.',
                    },
                  ),
                  deliveryChannel: t.String({
                    example: 'pickup-in-point',
                    title: 'deliveryChannel',
                    description:
                      'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                  }),
                  id: t.String({
                    example: 'Curbside pickup',
                    title: 'id',
                    description: 'Identifier of the delivery method.',
                  }),
                  name: t.String({
                    example: 'Curbside pickup',
                    title: 'name',
                    description: 'Name of the delivery method.',
                  }),
                  pickupStoreInfo: t.Union([
                    t.Object(
                      {
                        additionalInfo: t.String({
                          example: 'Pick up your order at the cashier.',
                          title: 'additionalInfo',
                          description: 'Description or extra information about the pickup point.',
                        }),
                        address: t.Object(
                          {
                            addressId: t.String({
                              example: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                              title: 'addressId',
                              description: 'Identifies the pickup point.',
                            }),
                            addressType: t.String({
                              example: 'pickup',
                              title: ' addressType',
                              description: 'The possible value is pickup.',
                            }),
                            city: t.String({
                              example: 'Rio de Janeiro',
                              title: 'city',
                              description: "Pickup point's city.",
                            }),
                            complement: t.String({
                              example: '2nd floor',
                              title: 'complement',
                              description: 'Complement of the pickup point address.',
                            }),
                            country: t.String({
                              example: 'BRA',
                              title: 'country',
                              description:
                                '3-digit ISO code of the country where the pickup point is located.',
                            }),
                            geoCoordinates: t.Array(
                              t.Number({
                                example: 25.401705,
                                title: 'geoCoordinates',
                                description:
                                  'Contains the geographic coordinates of the pickup point.',
                              }),
                              {
                                example: [-49.334934, 25.401705],
                                title: 'geoCoordinates',
                                description:
                                  'Contains the geographic coordinates of the pickup point.',
                              },
                            ),
                            neighborhood: t.String({
                              example: 'Botafogo',
                              title: 'neighborhood',
                              description: 'Neighborhood where the pickup point is located.',
                            }),
                            number: t.String({
                              example: '100',
                              title: 'number',
                              description: 'Address number of the pickup point.',
                            }),
                            postalCode: t.String({
                              example: '82320-040',
                              title: 'postalCode',
                              description:
                                'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                            }),
                            receiverName: t.Union([
                              t.String({
                                example: 'Juliana',
                                title: 'receiverName',
                                description:
                                  'Name of the person who will receive the product. May be sent as `null`.',
                              }),
                              t.Null(),
                            ]),
                            reference: t.Union([
                              t.String({
                                example: 'Right next to the Unicorn statue.',
                                title: 'reference',
                                description: 'A reference for the pickup point address. ',
                              }),
                              t.Null(),
                            ]),
                            state: t.String({
                              example: 'RJ',
                              title: 'state',
                              description: "Pickup point's state.",
                            }),
                            street: t.String({
                              example: 'Rua Praia de Botafogo',
                              title: 'street',
                              description: 'Street where the pickup point is located.',
                            }),
                          },
                          {
                            example: {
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
                            title: 'address',
                            description: 'Address data of the pickup point.',
                          },
                        ),
                        friendlyName: t.String({
                          example: 'Store ABC',
                          title: 'friendlyName',
                          description: 'Friendly name of the pickup point.',
                        }),
                        isPickupStore: t.Boolean({
                          example: true,
                          title: 'isPickupStore',
                          description: '`true` if it is a pickup point.',
                        }),
                      },
                      {
                        example: {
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
                        title: 'pickupStoreInfo',
                        description:
                          'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                      },
                    ),
                    t.Null(),
                  ]),
                  price: t.Integer({
                    maximum: 9007199254740991,
                    example: 846,
                    title: 'price',
                    description: 'Delivery price. The two last digits are the cents.',
                  }),
                  shippingEstimate: t.String({
                    example: '19bd',
                    title: 'shippingEstimate',
                    description:
                      'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                  }),
                },
                {
                  example: {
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
                  title: 'slas',
                  description: 'Object with delivery methods information.',
                },
              ),
              {
                example: [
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
                title: 'slas',
                description: 'Contains the available delivery methods.',
              },
            ),
            stockBalance: t.Integer({
              maximum: 9007199254740991,
              example: 199,
              title: 'stockBalance',
              description: 'Stock balance of the SKU.',
            }),
          },
          {
            example: {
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
            title: 'A Schema',
            description: 'An explanation about the purpose of this instance.',
          },
        ),
        {
          example: [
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
          title: 'logisticsInfo',
          description:
            'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
        },
      ),
      postalCode: t.String({
        example: '80250000',
        title: 'postalCode',
        description:
          'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
      }),
    },
    {
      example: {
        country: 'BRA',
        items: [
          {
            id: '2000037',
            listPrice: 67203,
            measurementUnit: 'un',
            merchantName: 'mySeller1',
            offerings: [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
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
      title: 'Response body',
      description: 'Expected response body of fulfillment simulation',
    },
  ),
  orderPlacementParams: t.Object({
    marketplaceServicesEndpoint: t.String({
      example: 'https://marketplaceexample.externalseller.com',
    }),
  }),
  orderPlacementHeaders: t.Object({
    'content-length': t.String({ example: '2183' }),
    authorization: t.String({ example: 'VTEX key="appKey" token="appToken"' }),
    'x-vtex-api-appkey': t.String({ example: 'appKey' }),
    'x-vtex-api-apptoken': t.String({ example: 'appToken' }),
    accept: t.String({ example: 'application/json' }),
    'accept-enconding': t.String({ example: 'gzip, deflate' }),
    'x-vtex-operation-id': t.String({ example: '8032114b-63e9-4e64-b30c-f7afcf676d7a' }),
    'x-forwarded-proto': t.String({ example: 'https' }),
    'x-forwarded-for': t.String({ example: '179.35.30.186, 130.176.35.67, 172.16.247.49' }),
    'x-vtex-cache-client-bypass': t.String({ example: '1' }),
    'content-type': t.String({ example: 'application/json' }),
    traceparent: t.String({ example: '00-083c0ca18bc8d94183f333809a70cd64-bf5e9a641e230540-00' }),
  }),
  mkpOrderCancellationParams: t.Object({
    marketplaceServicesEndpoint: t.String({ example: 'marketplaceexample.externalseller.com' }),
    marketplaceOrderId: t.String({ default: '1138342255777-01' }),
  }),
  mkpOrderCancellationHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  mkpOrderCancellationBody: t.Object({
    marketplaceOrderId: t.String({
      description:
        'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
      default: '1138342255777-01',
    }),
  }),
  authorizeFulfillmentParams: t.Object({
    marketplaceServicesEndpoint: t.String({
      example: 'https://marketplaceexample.externalseller.com',
    }),
    marketplaceOrderId: t.String({ example: '00-1268540501456-01' }),
  }),
  authorizeFulfillmentHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  authorizeFulfillmentBody: t.Object({
    marketplaceOrderId: t.String({
      example: '1138342255777-01',
      description:
        'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
    }),
  }),
  cancelOrderInMarketplaceParams: t.Object({
    marketplaceServicesEndpoint: t.String({ example: 'marketplaceservicesendpoint.myvtex.com' }),
    marketplaceOrderId: t.String({ example: '1138342255777-01' }),
  }),
  cancelOrderInMarketplaceHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  cancelOrderInMarketplaceBody: t.Object({
    reason: t.String({
      example: 'Product is unavailable',
      description: "Insert here the reason for the order's cancellation.",
    }),
  }),
  sendInvoiceParams: t.Object({
    marketplaceServicesEndpoint: t.String({ example: 'marketplaceservicesendpoint.myvtex.com' }),
    marketplaceOrderId: t.String({ example: '1138342255777-01' }),
  }),
  sendInvoiceHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  sendInvoiceBody: t.Object({
    courier: t.Optional(
      t.String({ example: 'courier-example', description: 'Courier, if available on invoice.' }),
    ),
    invoiceNumber: t.String({ example: 'NFe-00002', description: 'Invoice number' }),
    invoiceValue: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 6000, description: 'Invoice value.' }),
    ),
    issuanceDate: t.Optional(
      t.String({ example: '2021-05-21T10:00:00', description: 'Issuance date.' }),
    ),
    items: t.Array(
      t.Object(
        {
          id: t.String({ example: '6', description: 'SKU ID.' }),
          price: t.Integer({
            maximum: 9007199254740991,
            example: 5500,
            description: 'Price of the item.',
          }),
          quantity: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'Quantity of items of the SKU in the cart.',
          }),
        },
        { description: '' },
      ),
      { description: 'Array containing the order items.' },
    ),
    trackingNumber: t.Optional(
      t.String({ example: '12345678abc', description: 'Tracking number.' }),
    ),
    trackingUrl: t.Optional(
      t.String({ example: 'https://courier-example.com/tracking', description: 'Tracking URL.' }),
    ),
    type: t.String({
      example: 'Output',
      description:
        'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
    }),
  }),
  sendTrackingInformationParams: t.Object({
    marketplaceServicesEndpoint: t.String({ example: 'marketplaceservicesendpoint.myvtex.com' }),
    marketplaceOrderId: t.String({ example: '1138342255777-01' }),
    invoiceNumber: t.String({ example: 'NFe-00002' }),
  }),
  sendTrackingInformationHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  sendTrackingInformationBody: t.Object({
    courier: t.Optional(t.String({ example: 'courier-example', description: 'Courier.' })),
    dispatchedDate: t.Optional(
      t.String({ example: '2021-06-09', description: 'Date of order dispatch.' }),
    ),
    trackingNumber: t.Optional(
      t.String({ example: '12345678abc', description: 'Tracking number.' }),
    ),
    trackingUrl: t.Optional(
      t.String({ example: 'https://courier-example.com/tracking', description: 'Tracking URL.' }),
    ),
  }),
  updateTrackingStatusParams: t.Object({
    marketplaceServicesEndpoint: t.String({ example: 'marketplaceservicesendpoint.myvtex.com' }),
    marketplaceOrderId: t.String({ example: '1138342255777-01' }),
    invoiceNumber: t.String({ example: 'NFe-00002' }),
  }),
  updateTrackingStatusHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  updateTrackingStatusBody: t.Object({
    events: t.Optional(
      t.Array(
        t.Object({
          city: t.Optional(
            t.String({ example: 'Rio de Janeiro', description: 'City where the event ocurred.' }),
          ),
          date: t.Optional(
            t.String({ example: '2021-03-16', description: 'Date when event ocurred.' }),
          ),
          description: t.Optional(
            t.String({ example: 'Order delivered.', description: 'Description of the event.' }),
          ),
          state: t.Optional(
            t.String({ example: 'Rio de Janeiro', description: 'State where the event ocurred.' }),
          ),
        }),
        { description: 'Array containing information on each tracking event received.' },
      ),
    ),
    isDelivered: t.Boolean({
      example: true,
      description: 'Indicates if order has been delivered. `false` if it is in transit.',
    }),
  }),
} as const

export type PvtModel = { [k in keyof typeof PvtModel]: UnwrapSchema<(typeof PvtModel)[k]> }
