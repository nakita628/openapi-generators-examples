import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono().post(
  '/api/checkout/pub/orderForms/simulation',
  describeRoute({
    deprecated: false,
    description:
      'This endpoint can be triggered by marketplaces to simulate the fulfillment of an item in the cart.\r\n\r\nThe fulfillment information is useful whenever you need to know the availability of fulfilling an order for a specific cart setting, since the API response will let you know the updated price, inventory and shipping data.',
    operationId: 'fulfillment-simulation-external-marketplace',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              country: 'BRA',
              geoCoordinates: [-47.924747467041016, -15.832582473754883],
              itemMetadata: {
                items: [
                  {
                    assemblyOptions: [
                      {
                        composition: null,
                        id: 'T-Shirt Customization',
                        inputValues: {
                          'T-Shirt Name': { domain: ['[]'], maximumNumberOfCharacters: 2 },
                        },
                        name: 'T-Shirt Customization',
                        required: false,
                      },
                    ],
                    id: '1',
                    seller: '1',
                  },
                ],
              },
              items: [
                {
                  availability: 'available',
                  id: '1',
                  listPrice: 9999,
                  measurementUnit: 'un',
                  offerings: [],
                  parentAssemblyBinding: null,
                  parentItemIndex: null,
                  price: 9999,
                  priceDefinition: {
                    calculatedSellingPrice: 2999700,
                    sellingPrices: [{ quantity: 1, value: 2999700 }],
                    total: 2999700,
                  },
                  priceTags: [
                    {
                      identifier: '1234abc-5678b-1234c',
                      isPercentual: false,
                      name: 'DISCOUNT@MANUALPRICE',
                      rawValue: -50,
                      value: -5000,
                    },
                  ],
                  priceValidUntil: '2023-07-12T11:49:01Z',
                  quantity: 1,
                  requestIndex: 0,
                  rewardValue: 0,
                  seller: '1',
                  sellerChain: ['1'],
                  sellingPrice: 2999700,
                  tax: 0,
                  unitMultiplier: 300,
                },
              ],
              logisticsInfo: [
                {
                  addressId: null,
                  deliveryChannels: [{ id: 'pickup-in-point' }, { id: 'delivery' }],
                  itemIndex: 0,
                  quantity: 1,
                  selectedDeliveryChannel: null,
                  selectedSla: null,
                  shipsTo: ['BRA'],
                  slas: [
                    {
                      availableDeliveryWindows: {
                        endDateUtc: '2017-03-27T00:00:00+00:00',
                        lisPrice: 0,
                        price: 0,
                        startDateUtc: '2017-03-27T00:00:00+00:00',
                        tax: 0,
                      },
                      deliveryChannel: 'delivery',
                      deliveryIds: [
                        {
                          courierId: '1',
                          courierName: 'Transportadora',
                          dockId: '1',
                          kitItemDetails: [],
                          quantity: 1,
                          warehouseId: '1_1',
                        },
                      ],
                      deliveryWindow: {
                        endDateUtc: '2014-04-21T12:00:00+00:00',
                        listprice: 1000,
                        price: 0,
                        startDateUtc: '2014-04-21T09:00:00+00:00',
                        tax: 0,
                      },
                      id: 'Normal',
                      listPrice: 1500,
                      lockTTL: '10d',
                      name: 'Normal',
                      pickupDistance: 0,
                      pickupPointId: null,
                      pickupStoreInfo: {
                        additionalInfo: null,
                        address: null,
                        dockId: null,
                        friendlyName: null,
                        isPickupStore: false,
                      },
                      polygonName: null,
                      price: 1500,
                      shippingEstimate: '3bd',
                      shippingEstimateDate: null,
                      tax: 0,
                      transitTime: '3bd',
                    },
                  ],
                },
              ],
              marketingData: {
                coupon: null,
                marketingTags: ['tag1', 'tag2'],
                utmCampaign: 'Black friday',
                utmMedium: 'CPC',
                utmSource: 'app',
                utmiCampaign: 'true',
                utmiPart: 'true',
                utmipage: 'true',
              },
              messages: [],
              paymentData: {
                availableAccounts: [],
                availableAssociations: {},
                availableTokens: [],
                giftCardMessages: [],
                giftCards: [],
                installmentOptions: [
                  {
                    bin: null,
                    installments: [
                      {
                        count: 1,
                        hasInterestRate: false,
                        interestRate: 0,
                        sellerMerchantInstallments: [
                          {
                            count: 1,
                            hasInterestRate: false,
                            id: 'LOJADOBRENO',
                            interestRate: 0,
                            total: 2999700,
                            value: 2999700,
                          },
                        ],
                        total: 2999700,
                        value: 2999700,
                      },
                    ],
                    paymentGroupName: 'creditCardPaymentGroup',
                    paymentName: 'Visa',
                    paymentSystem: '2',
                    value: 2999700,
                  },
                  {
                    bin: null,
                    installments: [
                      {
                        count: 1,
                        hasInterestRate: false,
                        interestRate: 0,
                        sellerMerchantInstallments: [
                          {
                            count: 1,
                            hasInterestRate: false,
                            id: 'LOJADOBRENO',
                            interestRate: 0,
                            total: 2999700,
                            value: 2999700,
                          },
                        ],
                        total: 2999700,
                        value: 2999700,
                      },
                    ],
                    paymentGroupName: 'bankInvoicePaymentGroup',
                    paymentName: 'Boleto Bancário',
                    paymentSystem: '6',
                    value: 2999700,
                  },
                  {
                    bin: null,
                    installments: [
                      {
                        count: 1,
                        hasInterestRate: false,
                        interestRate: 0,
                        sellerMerchantInstallments: [
                          {
                            count: 1,
                            hasInterestRate: false,
                            id: 'LOJADOBRENO',
                            interestRate: 0,
                            total: 2999700,
                            value: 2999700,
                          },
                        ],
                        total: 2999700,
                        value: 2999700,
                      },
                    ],
                    paymentGroupName: 'MercadoPagoProPaymentGroup',
                    paymentName: 'MercadoPagoPro',
                    paymentSystem: '127',
                    value: 2999700,
                  },
                  {
                    bin: null,
                    installments: [
                      {
                        count: 1,
                        hasInterestRate: false,
                        interestRate: 0,
                        sellerMerchantInstallments: [
                          {
                            count: 1,
                            hasInterestRate: false,
                            id: 'LOJADOBRENO',
                            interestRate: 0,
                            total: 2999700,
                            value: 2999700,
                          },
                        ],
                        total: 2999700,
                        value: 2999700,
                      },
                    ],
                    paymentGroupName: 'custom202PaymentGroupPaymentGroup',
                    paymentName: 'Dinheiro',
                    paymentSystem: '202',
                    value: 2999700,
                  },
                ],
                paymentSystems: [
                  {
                    availablePayments: null,
                    description: '',
                    displayDocument: false,
                    dueDate: '2022-07-22T11:39:36.37197Z',
                    groupName: 'custom202PaymentGroupPaymentGroup',
                    id: 202,
                    isCustom: true,
                    name: 'Dinheiro',
                    requiresAuthentication: false,
                    requiresDocument: false,
                    stringId: '202',
                    template: 'custom202PaymentGroupPaymentGroup-template',
                    validator: null,
                  },
                  {
                    availablePayments: null,
                    description: '',
                    displayDocument: false,
                    dueDate: '2022-07-19T11:39:36.37197Z',
                    groupName: 'bankInvoicePaymentGroup',
                    id: 6,
                    isCustom: false,
                    name: 'Boleto Bancário',
                    requiresAuthentication: false,
                    requiresDocument: false,
                    stringId: '6',
                    template: 'bankInvoicePaymentGroup-template',
                    validator: null,
                  },
                  {
                    availablePayments: null,
                    description: '',
                    displayDocument: false,
                    dueDate: '2022-07-19T11:39:36.37197Z',
                    groupName: 'creditCardPaymentGroup',
                    id: 2,
                    isCustom: false,
                    name: 'Visa',
                    requiresAuthentication: false,
                    requiresDocument: false,
                    stringId: '2',
                    template: 'creditCardPaymentGroup-template',
                    validator: null,
                  },
                  {
                    availablePayments: null,
                    description: '',
                    displayDocument: false,
                    dueDate: '2022-07-19T11:39:36.37197Z',
                    groupName: 'MercadoPagoProPaymentGroup',
                    id: 127,
                    isCustom: false,
                    name: 'MercadoPagoPro',
                    requiresAuthentication: false,
                    requiresDocument: false,
                    stringId: '127',
                    template: 'MercadoPagoProPaymentGroup-template',
                    validator: null,
                  },
                ],
                payments: [],
              },
              pickupPoints: [],
              postalCode: '12345-000',
              purchaseConditions: {
                itemPurchaseConditions: [
                  {
                    id: '1',
                    listPrice: 9999,
                    price: 9999,
                    seller: '1',
                    sellerChain: ['1'],
                    slas: [
                      {
                        availableDeliveryWindows: {
                          endDateUtc: '2017-03-27T00:00:00+00:00',
                          lisPrice: 0,
                          price: 0,
                          startDateUtc: '2017-03-27T00:00:00+00:00',
                          tax: 0,
                        },
                        deliveryChannel: 'delivery',
                        deliveryIds: [
                          {
                            courierId: '1',
                            courierName: 'Transportadora',
                            dockId: '1',
                            kitItemDetails: [],
                            quantity: 1,
                            warehouseId: '1_1',
                          },
                        ],
                        deliveryWindow: {
                          endDateUtc: '2014-04-21T12:00:00+00:00',
                          listprice: 1000,
                          price: 0,
                          startDateUtc: '2014-04-21T09:00:00+00:00',
                          tax: 0,
                        },
                        id: 'Normal',
                        listPrice: 1500,
                        lockTTL: '10d',
                        name: 'Normal',
                        pickupDistance: 0,
                        pickupPointId: null,
                        pickupStoreInfo: {
                          additionalInfo: null,
                          address: null,
                          dockId: null,
                          friendlyName: null,
                          isPickupStore: false,
                        },
                        polygonName: null,
                        price: 1500,
                        shippingEstimate: '3bd',
                        shippingEstimateDate: null,
                        tax: 0,
                        transitTime: '3bd',
                      },
                    ],
                  },
                ],
              },
              ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
              selectableGifts: [],
              subscriptionData: null,
              totals: [{ id: 'Items', name: 'Total dos Itens', value: 2999700 }],
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  country: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    }),
                  ),
                  items: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        availability: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Availability.' }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'ID of the item.' }),
                        ),
                        listPrice: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'List price in cents.',
                          }),
                        ),
                        measurementUnit: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Measurement unit.' }),
                        ),
                        offerings: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description: 'Array containing offering information.',
                          }),
                        ),
                        parentAssemblyBinding: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'Parent assembly binding.',
                          }),
                        ),
                        parentItemIndex: Schema.optionalKey(
                          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                            description: 'Parent item index.',
                          }),
                        ),
                        price: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Price in cents.',
                          }),
                        ),
                        priceDefinition: Schema.optionalKey(
                          Schema.Struct({
                            calculatedSellingPrice: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: "Item's calculated unitary selling price in cents.",
                              }),
                            ),
                            sellingPrices: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  quantity: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Rounding quantity, meaning how many items are rounded to this value.',
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Value in cents for that specific rounding.',
                                    }),
                                  ),
                                }),
                              ).annotate({
                                description:
                                  'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                              }),
                            ),
                            total: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Total value for all units of the item in cents.',
                              }),
                            ),
                          }).annotate({
                            description: 'Price information for all units of a specific item.',
                          }),
                        ),
                        priceTags: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              identifier: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Price tag identifier.' }),
                              ),
                              isPercentual: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether price tag value is applied through a percentage.',
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Price tag name.' }),
                              ),
                              owner: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Identification of the responsible for the price tag.',
                                }),
                              ),
                              rawValue: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Price tag raw value.',
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Price tag value.',
                                }),
                              ),
                            }),
                          ).annotate({
                            description:
                              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                          }),
                        ),
                        priceValidUntil: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Price expiration date and time.',
                          }),
                        ),
                        quantity: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The quantity of the item the cart.',
                          }),
                        ),
                        requestIndex: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Request index information.',
                          }),
                        ),
                        rewardValue: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Reward value in cents.',
                          }),
                        ),
                        seller: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The seller responsible for the SKU.',
                          }),
                        ),
                        sellerChain: Schema.optionalKey(
                          Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate(
                            {
                              description:
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                            },
                          ),
                        ),
                        sellingPrice: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description:
                              'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                          }),
                        ),
                        tax: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Tax value in cents.',
                          }),
                        ),
                        unitMultiplier: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Unit multiplier.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'Information on each item in the cart.' }),
                  ),
                  logisticsInfo: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        addressId: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({ description: 'Address ID.' }),
                        ),
                        deliveryChannels: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Delivery channel ID.' }),
                              ),
                            }),
                          ).annotate({ description: 'List of available delivery channels.' }),
                        ),
                        itemIndex: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Index of item in items array.',
                          }),
                        ),
                        itemMetadata: Schema.optionalKey(
                          Schema.Struct({
                            items: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  assemblyOptions: Schema.optionalKey(
                                    Schema.Struct({
                                      composition: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description: 'Composition information.',
                                        }),
                                      ),
                                      id: Schema.optionalKey(
                                        Schema.String.annotate({ description: 'Item ID.' }),
                                      ),
                                      inputValues: Schema.optionalKey(
                                        Schema.Struct({}).annotate({
                                          description: 'Input values information.',
                                        }),
                                      ),
                                      name: Schema.optionalKey(
                                        Schema.String.annotate({ description: 'Item name.' }),
                                      ),
                                      required: Schema.optionalKey(
                                        Schema.Boolean.annotate({
                                          description: 'Indicates whether the item is required.',
                                        }),
                                      ),
                                    }).annotate({ description: 'Assembly options information.' }),
                                  ),
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Item ID.' }),
                                  ),
                                  seller: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Seller.' }),
                                  ),
                                }),
                              ).annotate({
                                description:
                                  'List of objects containing metadata on each item in the order.',
                              }),
                            ),
                          }).annotate({ description: 'Item metadata.' }),
                        ),
                        messages: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description:
                              'Array containing an object for each message generated by our servers while processing the request.',
                          }),
                        ),
                        pickupPoints: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description: 'Array containing pickup points information.',
                          }),
                        ),
                        purchaseConditions: Schema.optionalKey(
                          Schema.Struct({
                            itemPurchaseConditions: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Item ID.' }),
                                  ),
                                  listPrice: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'List price in cents.',
                                    }),
                                  ),
                                  price: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Price in cents.',
                                    }),
                                  ),
                                  seller: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Seller.' }),
                                  ),
                                  sellerChain: Schema.optionalKey(
                                    Schema.Array(Schema.Unknown).annotate({
                                      description:
                                        'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                                    }),
                                  ),
                                  slas: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        availableDeliveryWindows: Schema.optionalKey(
                                          Schema.Struct({
                                            endDateUtc: Schema.optionalKey(
                                              Schema.String.annotate({
                                                description:
                                                  'Delivery window ending day and time in UTC.',
                                              }),
                                            ),
                                            lisPrice: Schema.optionalKey(
                                              Schema.Number.check(Schema.isInt()).annotate({
                                                description: 'Delivery window list price.',
                                              }),
                                            ),
                                            price: Schema.optionalKey(
                                              Schema.Number.check(Schema.isInt()).annotate({
                                                description: 'Delivery window price.',
                                              }),
                                            ),
                                            startDateUtc: Schema.optionalKey(
                                              Schema.String.annotate({
                                                description:
                                                  'Delivery window starting day and time in UTC.',
                                              }),
                                            ),
                                            tax: Schema.optionalKey(
                                              Schema.Number.check(Schema.isInt()).annotate({
                                                description: 'Delivery window tax.',
                                              }),
                                            ),
                                          }).annotate({
                                            description:
                                              'This object contains information about the delivery window available to the shopper.',
                                          }),
                                        ),
                                        deliveryChannel: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description: 'Delivery channel.',
                                          }),
                                        ),
                                        deliveryIds: Schema.optionalKey(
                                          Schema.Array(
                                            Schema.Struct({
                                              courierId: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description: 'Courier ID.',
                                                }),
                                              ),
                                              courierName: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description: 'Courier name.',
                                                }),
                                              ),
                                              dockId: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description: 'Warehouse ID.',
                                                }),
                                              ),
                                              quantity: Schema.optionalKey(
                                                Schema.Number.check(Schema.isInt()).annotate({
                                                  description: 'Quantity.',
                                                }),
                                              ),
                                              warehouseId: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description: 'Warehouse ID.',
                                                }),
                                              ),
                                            }),
                                          ).annotate({
                                            description: 'Information on each delivery ID.',
                                          }),
                                        ),
                                        deliveryWindow: Schema.optionalKey(
                                          Schema.Struct({
                                            endDateUtc: Schema.optionalKey(
                                              Schema.String.annotate({
                                                description:
                                                  'Delivery window ending day and time in UTC.',
                                              }),
                                            ),
                                            lisPrice: Schema.optionalKey(
                                              Schema.Number.check(Schema.isInt()).annotate({
                                                description: 'Delivery window list price.',
                                              }),
                                            ),
                                            price: Schema.optionalKey(
                                              Schema.Number.check(Schema.isInt()).annotate({
                                                description: 'Delivery window price.',
                                              }),
                                            ),
                                            startDateUtc: Schema.optionalKey(
                                              Schema.String.annotate({
                                                description:
                                                  'Delivery window starting day and time in UTC.',
                                              }),
                                            ),
                                            tax: Schema.optionalKey(
                                              Schema.Number.check(Schema.isInt()).annotate({
                                                description: 'Delivery window tax.',
                                              }),
                                            ),
                                          }).annotate({
                                            description:
                                              'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                          }),
                                        ),
                                        id: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'SLA ID.' }),
                                        ),
                                        listPrice: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: 'List price in cents.',
                                          }),
                                        ),
                                        lockTTL: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description: 'Estimate date of delivery.',
                                          }),
                                        ),
                                        name: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'SLA name.' }),
                                        ),
                                        pickupDistance: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: 'Pickup point distance.',
                                          }),
                                        ),
                                        pickupPointId: Schema.optionalKey(
                                          Schema.NullOr(Schema.String).annotate({
                                            description: 'Pickup point ID.',
                                          }),
                                        ),
                                        pickupStoreInfo: Schema.optionalKey(
                                          Schema.Struct({
                                            additionalInfo: Schema.optionalKey(
                                              Schema.NullOr(Schema.String).annotate({
                                                description: 'Additional information.',
                                              }),
                                            ),
                                            address: Schema.optionalKey(
                                              Schema.NullOr(Schema.Struct({})).annotate({
                                                description: 'Address information.',
                                              }),
                                            ),
                                            dockId: Schema.optionalKey(
                                              Schema.NullOr(Schema.String).annotate({
                                                description: 'Corresponding dock ID.',
                                              }),
                                            ),
                                            friendlyName: Schema.optionalKey(
                                              Schema.NullOr(Schema.String).annotate({
                                                description: 'Friendly name.',
                                              }),
                                            ),
                                            isPickupStore: Schema.optionalKey(
                                              Schema.Boolean.annotate({
                                                description:
                                                  'Indicates whether it is the pickup store.',
                                              }),
                                            ),
                                          }).annotate({
                                            description: 'Information on the pickup store.',
                                          }),
                                        ),
                                        polygonName: Schema.optionalKey(
                                          Schema.NullOr(Schema.String).annotate({
                                            description: 'Polygon name.',
                                          }),
                                        ),
                                        price: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: 'Price in cents.',
                                          }),
                                        ),
                                        shippingEstimate: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                          }),
                                        ),
                                        shippingEstimateDate: Schema.optionalKey(
                                          Schema.NullOr(Schema.String).annotate({
                                            description: 'Shipping estimate date.',
                                          }),
                                        ),
                                        tax: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: 'Tax in cents.',
                                          }),
                                        ),
                                        transitTime: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'Transit time. For instance, "three business days" is represented as `3bd`.',
                                          }),
                                        ),
                                      }),
                                    ).annotate({ description: 'Information on available SLAs.' }),
                                  ),
                                }),
                              ).annotate({
                                description:
                                  'List of objects containing purchase condition information on each item in the order.',
                              }),
                            ),
                          }).annotate({ description: 'Purchase conditions information.' }),
                        ),
                        quantity: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Quantity.',
                          }),
                        ),
                        selectedDeliveryChannel: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                          }),
                        ),
                        selectedSla: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'Selected SLA. For example, `"normal"` or `"express"`.',
                          }),
                        ),
                        shipsTo: Schema.optionalKey(
                          Schema.Array(Schema.Unknown).annotate({
                            description: 'List of countries that the item may be shipped to.',
                          }),
                        ),
                        slas: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              availableDeliveryWindows: Schema.optionalKey(
                                Schema.Struct({
                                  endDateUtc: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Delivery window ending day and time in UTC.',
                                    }),
                                  ),
                                  lisPrice: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Delivery window list price.',
                                    }),
                                  ),
                                  price: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Delivery window price.',
                                    }),
                                  ),
                                  startDateUtc: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Delivery window starting day and time in UTC.',
                                    }),
                                  ),
                                  tax: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Delivery window tax.',
                                    }),
                                  ),
                                }).annotate({
                                  description:
                                    'This object contains information about the delivery window available to the shopper.',
                                }),
                              ),
                              deliveryChannel: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Delivery channel.' }),
                              ),
                              deliveryIds: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    courierId: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Courier ID.' }),
                                    ),
                                    courierName: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Courier name.' }),
                                    ),
                                    dockId: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Warehouse ID.' }),
                                    ),
                                    quantity: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description: 'Quantity.',
                                      }),
                                    ),
                                    warehouseId: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Warehouse ID.' }),
                                    ),
                                  }),
                                ).annotate({ description: 'Information on each delivery ID.' }),
                              ),
                              deliveryWindow: Schema.optionalKey(
                                Schema.Struct({
                                  endDateUtc: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Delivery window ending day and time in UTC.',
                                    }),
                                  ),
                                  lisPrice: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Delivery window list price.',
                                    }),
                                  ),
                                  price: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Delivery window price.',
                                    }),
                                  ),
                                  startDateUtc: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Delivery window starting day and time in UTC.',
                                    }),
                                  ),
                                  tax: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Delivery window tax.',
                                    }),
                                  ),
                                }).annotate({
                                  description:
                                    'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'SLA ID.' }),
                              ),
                              listPrice: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'List price in cents.',
                                }),
                              ),
                              lockTTL: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Estimate date of delivery.',
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'SLA name.' }),
                              ),
                              pickupDistance: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Pickup point distance.',
                                }),
                              ),
                              pickupPointId: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'Pickup point ID.',
                                }),
                              ),
                              pickupStoreInfo: Schema.optionalKey(
                                Schema.Struct({
                                  additionalInfo: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'Additional information.',
                                    }),
                                  ),
                                  address: Schema.optionalKey(
                                    Schema.NullOr(Schema.Struct({})).annotate({
                                      description: 'Address information.',
                                    }),
                                  ),
                                  dockId: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'Corresponding dock ID.',
                                    }),
                                  ),
                                  friendlyName: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'Friendly name.',
                                    }),
                                  ),
                                  isPickupStore: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description: 'Indicates whether it is the pickup store.',
                                    }),
                                  ),
                                }).annotate({ description: 'Information on the pickup store.' }),
                              ),
                              polygonName: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'Polygon name.',
                                }),
                              ),
                              price: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Price in cents.',
                                }),
                              ),
                              shippingEstimate: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                }),
                              ),
                              shippingEstimateDate: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'Shipping estimate date.',
                                }),
                              ),
                              tax: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Tax in cents.',
                                }),
                              ),
                              transitTime: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Transit time. For instance, "three business days" is represented as `3bd`.',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Information on available SLAs.' }),
                        ),
                        subscriptionData: Schema.optionalKey(
                          Schema.NullOr(Schema.Struct({})).annotate({
                            description: 'Subscription information.',
                          }),
                        ),
                        totals: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Total ID.' }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Total name.' }),
                              ),
                              value: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Total value.',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Information on order totals.' }),
                        ),
                      }),
                    ).annotate({
                      description:
                        'Array with logistics information on each item of the `items` array in the `orderForm`.',
                    }),
                  ),
                  marketingData: Schema.optionalKey(
                    Schema.NullOr(Schema.Struct({})).annotate({
                      description:
                        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                    }),
                  ),
                  paymentData: Schema.optionalKey(
                    Schema.Struct({
                      availableAccounts: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'Available accounts.',
                        }),
                      ),
                      availableAssociations: Schema.optionalKey(
                        Schema.Struct({}).annotate({ description: 'Available associations.' }),
                      ),
                      availableTokens: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({ description: 'Available tokens.' }),
                      ),
                      giftCardMessages: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'Array of gift card messages.',
                        }),
                      ),
                      giftCards: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'Gift card information, if it applies to the order.',
                        }),
                      ),
                      installmentOptions: Schema.optionalKey(
                        Schema.Struct({
                          bin: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({ description: 'Bin.' }),
                          ),
                          installments: Schema.optionalKey(
                            Schema.Struct({
                              count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Count information.',
                                }),
                              ),
                              hasInterestRate: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Indicates whether the payment has interest.',
                                }),
                              ),
                              interestRate: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Interest rate value.',
                                }),
                              ),
                              sellerMerchantInstallments: Schema.optionalKey(
                                Schema.Array(Schema.Unknown).annotate({
                                  description: 'Seller merchant installments information.',
                                }),
                              ),
                              total: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Value of the order without the interest rate. The value is shown without separating cents.',
                                }),
                              ),
                            }).annotate({ description: 'Installments information.' }),
                          ),
                          paymentGroupName: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Payment group name.' }),
                          ),
                          paymentName: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Payment name.' }),
                          ),
                          paymentSystem: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Payment system identification.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Total value assigned to this payment.',
                            }),
                          ),
                        }).annotate({ description: 'Installment options information.' }),
                      ),
                      paymentSystems: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            availablePayments: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Availability of payment.',
                              }),
                            ),
                            description: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Description.' }),
                            ),
                            displayDocument: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicates whether a document is shown.',
                              }),
                            ),
                            dueDate: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Payment due date.' }),
                            ),
                            groupName: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Payment group name.' }),
                            ),
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Payment system ID.',
                              }),
                            ),
                            isCustom: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicates whether it is custom.',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Payment system name.' }),
                            ),
                            requiresAuthentication: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicates whether a authentication is required.',
                              }),
                            ),
                            requiresDocument: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicates whether a document is required.',
                              }),
                            ),
                            stringId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'String ID.' }),
                            ),
                            template: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Template.' }),
                            ),
                            validator: Schema.optionalKey(
                              Schema.NullOr(Schema.Struct({})).annotate({
                                description: 'Payment system validator.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Information on payment systems.' }),
                      ),
                      payments: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'Information on each payment.',
                        }),
                      ),
                    }).annotate({ description: 'Payment data information.' }),
                  ),
                  postalCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Postal Code.' }),
                  ),
                  ratesAndBenefitsData: Schema.optionalKey(
                    Schema.Struct({
                      rateAndBenefitsIdentifiers: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'List with rates and benefits identifiers.',
                        }),
                      ),
                      teaser: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description: 'List with rates and benefits teasers.',
                        }),
                      ),
                    }).annotate({
                      description: 'Information on rates and benefits that apply to the order.',
                    }),
                  ),
                  selectableGifts: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({
                      description: 'Array containing the data of the item selected as a gift.',
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Fulfillment simulation - External Marketplace',
    tags: ['External Marketplace'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        affiliateId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MNF'))),
        sc: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        ),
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
      Schema.StructWithRest(
        Schema.Struct({
          clientProfileData: Schema.optionalKey(
            Schema.Struct({
              corporateDocument: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Corporate document, if the customer is a legal entity.',
                }),
              ),
              corporateName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Company name, if the customer is a legal entity.',
                }),
              ),
              corporatePhone: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Corporate phone number, if the customer is a legal entity.',
                }),
              ),
              customerClass: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
              ),
              document: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Document informed by the customer.',
                  jsonSchemaExamples: ['12345678900'],
                }),
              ),
              documentType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of the document informed by the customer.',
                  jsonSchemaExamples: ['cpf'],
                }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Email address.',
                  jsonSchemaExamples: ['clark.kent@example.com'],
                }),
              ),
              firstName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'First name.',
                  jsonSchemaExamples: ['Clark'],
                }),
              ),
              isCorporate: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether the customer is a legal entity.',
                }),
              ),
              lastName: Schema.optionalKey(
                Schema.String.annotate({ description: 'Last name.', jsonSchemaExamples: ['Kent'] }),
              ),
              phone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Phone number.',
                  jsonSchemaExamples: ['+552199999999'],
                }),
              ),
              profileCompleteOnLoading: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether profile is complete on loading.',
                }),
              ),
              profileErrorOnLoading: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({
                  description: 'Indicates whether profile presents error on loading.',
                }),
              ),
              stateInscription: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'State inscription, if the customer is a legal entity.',
                }),
              ),
              tradeName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Trade name, if the customer is a legal entity.',
                }),
              ),
            }).annotate({ description: "Customer's profile information." }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
              jsonSchemaExamples: ['BRA'],
            }),
          ),
          geoCoordinates: Schema.Array(
            Schema.Number.annotate({ jsonSchemaExamples: [-47.924747467041016] }),
          )
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed([-47.924747467041016, -15.832582473754883]),
              ),
            )
            .annotate({
              description:
                'Array containing two floats with geocoordinates, first longitude, then latitude.',
            }),
          isCheckedIn: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Indicates whether order is checked in.' }),
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The SKU ID.', jsonSchemaExamples: ['1'] }),
                ),
                quantity: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description:
                      'The quantity of items of this specific SKU in the cart to be simulated.',
                    jsonSchemaExamples: [1],
                  }),
                ),
                seller: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                    jsonSchemaExamples: ['1'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array containing information about the SKUs inside the cart to be simulated.',
            }),
          ),
          marketingData: Schema.Struct({
            coupon: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('free-shipping')),
            ).annotate({
              description:
                'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
            }),
            utmCampaign: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Black friday')),
            ).annotate({ description: 'UTM campaign' }),
            utmMedium: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('CPC')),
            ).annotate({ description: 'UTM medium.' }),
            utmSource: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Facebook')),
            ).annotate({ description: 'UTM source.' }),
            utmiCampaign: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('utmi_campaign-example')),
            ).annotate({ description: 'utmi_campaign (internal utm).' }),
            utmiPage: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('utmi_page-example')),
            ).annotate({ description: 'utmi_page (internal utm).' }),
            utmiPart: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('utmi_part-example')),
            ).annotate({ description: 'utmi_part (internal utm).' }),
          }).annotate({
            description:
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          }),
          postalCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Postal code.',
              jsonSchemaExamples: ['12345-000'],
            }),
          ),
          selectedSla: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SLA selected by the customer.',
              jsonSchemaExamples: ['Normal'],
            }),
          ),
          storeId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'ID of the store.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => ['id', 'quantity', 'seller'].every((key) => key in input)),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
