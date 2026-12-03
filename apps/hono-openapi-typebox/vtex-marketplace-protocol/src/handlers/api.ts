import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
              toStandardSchemaV1(
                Type.Object({
                  country: Type.Optional(
                    Type.String({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    }),
                  ),
                  items: Type.Optional(
                    Type.Array(
                      Type.Object({
                        availability: Type.Optional(Type.String({ description: 'Availability.' })),
                        id: Type.Optional(Type.String({ description: 'ID of the item.' })),
                        listPrice: Type.Optional(
                          Type.Integer({ description: 'List price in cents.' }),
                        ),
                        measurementUnit: Type.Optional(
                          Type.String({ description: 'Measurement unit.' }),
                        ),
                        offerings: Type.Optional(
                          Type.Array(Type.Any(), {
                            description: 'Array containing offering information.',
                          }),
                        ),
                        parentAssemblyBinding: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Parent assembly binding.' }),
                            Type.Null(),
                          ]),
                        ),
                        parentItemIndex: Type.Optional(
                          Type.Union([
                            Type.Integer({ description: 'Parent item index.' }),
                            Type.Null(),
                          ]),
                        ),
                        price: Type.Optional(Type.Integer({ description: 'Price in cents.' })),
                        priceDefinition: Type.Optional(
                          Type.Object(
                            {
                              calculatedSellingPrice: Type.Optional(
                                Type.Integer({
                                  description: "Item's calculated unitary selling price in cents.",
                                }),
                              ),
                              sellingPrices: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    quantity: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Rounding quantity, meaning how many items are rounded to this value.',
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.Integer({
                                        description: 'Value in cents for that specific rounding.',
                                      }),
                                    ),
                                  }),
                                  {
                                    description:
                                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                                  },
                                ),
                              ),
                              total: Type.Optional(
                                Type.Integer({
                                  description: 'Total value for all units of the item in cents.',
                                }),
                              ),
                            },
                            { description: 'Price information for all units of a specific item.' },
                          ),
                        ),
                        priceTags: Type.Optional(
                          Type.Array(
                            Type.Object({
                              identifier: Type.Optional(
                                Type.String({ description: 'Price tag identifier.' }),
                              ),
                              isPercentual: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether price tag value is applied through a percentage.',
                                }),
                              ),
                              name: Type.Optional(Type.String({ description: 'Price tag name.' })),
                              owner: Type.Optional(
                                Type.String({
                                  description:
                                    'Identification of the responsible for the price tag.',
                                }),
                              ),
                              rawValue: Type.Optional(
                                Type.Integer({ description: 'Price tag raw value.' }),
                              ),
                              value: Type.Optional(
                                Type.Integer({ description: 'Price tag value.' }),
                              ),
                            }),
                            {
                              description:
                                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                            },
                          ),
                        ),
                        priceValidUntil: Type.Optional(
                          Type.String({ description: 'Price expiration date and time.' }),
                        ),
                        quantity: Type.Optional(
                          Type.Integer({ description: 'The quantity of the item the cart.' }),
                        ),
                        requestIndex: Type.Optional(
                          Type.Integer({ description: 'Request index information.' }),
                        ),
                        rewardValue: Type.Optional(
                          Type.Integer({ description: 'Reward value in cents.' }),
                        ),
                        seller: Type.Optional(
                          Type.String({ description: 'The seller responsible for the SKU.' }),
                        ),
                        sellerChain: Type.Optional(
                          Type.Array(Type.String({ description: 'Seller.' }), {
                            description:
                              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                          }),
                        ),
                        sellingPrice: Type.Optional(
                          Type.Integer({
                            description:
                              'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                          }),
                        ),
                        tax: Type.Optional(Type.Integer({ description: 'Tax value in cents.' })),
                        unitMultiplier: Type.Optional(
                          Type.Integer({ description: 'Unit multiplier.' }),
                        ),
                      }),
                      { description: 'Information on each item in the cart.' },
                    ),
                  ),
                  logisticsInfo: Type.Optional(
                    Type.Array(
                      Type.Object({
                        addressId: Type.Optional(
                          Type.Union([Type.String({ description: 'Address ID.' }), Type.Null()]),
                        ),
                        deliveryChannels: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(
                                Type.String({ description: 'Delivery channel ID.' }),
                              ),
                            }),
                            { description: 'List of available delivery channels.' },
                          ),
                        ),
                        itemIndex: Type.Optional(
                          Type.Integer({ description: 'Index of item in items array.' }),
                        ),
                        itemMetadata: Type.Optional(
                          Type.Object(
                            {
                              items: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    assemblyOptions: Type.Optional(
                                      Type.Object(
                                        {
                                          composition: Type.Optional(
                                            Type.Union([
                                              Type.String({
                                                description: 'Composition information.',
                                              }),
                                              Type.Null(),
                                            ]),
                                          ),
                                          id: Type.Optional(
                                            Type.String({ description: 'Item ID.' }),
                                          ),
                                          inputValues: Type.Optional(
                                            Type.Object(
                                              {},
                                              { description: 'Input values information.' },
                                            ),
                                          ),
                                          name: Type.Optional(
                                            Type.String({ description: 'Item name.' }),
                                          ),
                                          required: Type.Optional(
                                            Type.Boolean({
                                              description:
                                                'Indicates whether the item is required.',
                                            }),
                                          ),
                                        },
                                        { description: 'Assembly options information.' },
                                      ),
                                    ),
                                    id: Type.Optional(Type.String({ description: 'Item ID.' })),
                                    seller: Type.Optional(Type.String({ description: 'Seller.' })),
                                  }),
                                  {
                                    description:
                                      'List of objects containing metadata on each item in the order.',
                                  },
                                ),
                              ),
                            },
                            { description: 'Item metadata.' },
                          ),
                        ),
                        messages: Type.Optional(
                          Type.Array(Type.Any(), {
                            description:
                              'Array containing an object for each message generated by our servers while processing the request.',
                          }),
                        ),
                        pickupPoints: Type.Optional(
                          Type.Array(Type.Any(), {
                            description: 'Array containing pickup points information.',
                          }),
                        ),
                        purchaseConditions: Type.Optional(
                          Type.Object(
                            {
                              itemPurchaseConditions: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    id: Type.Optional(Type.String({ description: 'Item ID.' })),
                                    listPrice: Type.Optional(
                                      Type.Integer({ description: 'List price in cents.' }),
                                    ),
                                    price: Type.Optional(
                                      Type.Integer({ description: 'Price in cents.' }),
                                    ),
                                    seller: Type.Optional(Type.String({ description: 'Seller.' })),
                                    sellerChain: Type.Optional(
                                      Type.Array(Type.Any(), {
                                        description:
                                          'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                                      }),
                                    ),
                                    slas: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          availableDeliveryWindows: Type.Optional(
                                            Type.Object(
                                              {
                                                endDateUtc: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Delivery window ending day and time in UTC.',
                                                  }),
                                                ),
                                                lisPrice: Type.Optional(
                                                  Type.Integer({
                                                    description: 'Delivery window list price.',
                                                  }),
                                                ),
                                                price: Type.Optional(
                                                  Type.Integer({
                                                    description: 'Delivery window price.',
                                                  }),
                                                ),
                                                startDateUtc: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Delivery window starting day and time in UTC.',
                                                  }),
                                                ),
                                                tax: Type.Optional(
                                                  Type.Integer({
                                                    description: 'Delivery window tax.',
                                                  }),
                                                ),
                                              },
                                              {
                                                description:
                                                  'This object contains information about the delivery window available to the shopper.',
                                              },
                                            ),
                                          ),
                                          deliveryChannel: Type.Optional(
                                            Type.String({ description: 'Delivery channel.' }),
                                          ),
                                          deliveryIds: Type.Optional(
                                            Type.Array(
                                              Type.Object({
                                                courierId: Type.Optional(
                                                  Type.String({ description: 'Courier ID.' }),
                                                ),
                                                courierName: Type.Optional(
                                                  Type.String({ description: 'Courier name.' }),
                                                ),
                                                dockId: Type.Optional(
                                                  Type.String({ description: 'Warehouse ID.' }),
                                                ),
                                                quantity: Type.Optional(
                                                  Type.Integer({ description: 'Quantity.' }),
                                                ),
                                                warehouseId: Type.Optional(
                                                  Type.String({ description: 'Warehouse ID.' }),
                                                ),
                                              }),
                                              { description: 'Information on each delivery ID.' },
                                            ),
                                          ),
                                          deliveryWindow: Type.Optional(
                                            Type.Object(
                                              {
                                                endDateUtc: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Delivery window ending day and time in UTC.',
                                                  }),
                                                ),
                                                lisPrice: Type.Optional(
                                                  Type.Integer({
                                                    description: 'Delivery window list price.',
                                                  }),
                                                ),
                                                price: Type.Optional(
                                                  Type.Integer({
                                                    description: 'Delivery window price.',
                                                  }),
                                                ),
                                                startDateUtc: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Delivery window starting day and time in UTC.',
                                                  }),
                                                ),
                                                tax: Type.Optional(
                                                  Type.Integer({
                                                    description: 'Delivery window tax.',
                                                  }),
                                                ),
                                              },
                                              {
                                                description:
                                                  'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                              },
                                            ),
                                          ),
                                          id: Type.Optional(
                                            Type.String({ description: 'SLA ID.' }),
                                          ),
                                          listPrice: Type.Optional(
                                            Type.Integer({ description: 'List price in cents.' }),
                                          ),
                                          lockTTL: Type.Optional(
                                            Type.String({
                                              description: 'Estimate date of delivery.',
                                            }),
                                          ),
                                          name: Type.Optional(
                                            Type.String({ description: 'SLA name.' }),
                                          ),
                                          pickupDistance: Type.Optional(
                                            Type.Integer({ description: 'Pickup point distance.' }),
                                          ),
                                          pickupPointId: Type.Optional(
                                            Type.Union([
                                              Type.String({ description: 'Pickup point ID.' }),
                                              Type.Null(),
                                            ]),
                                          ),
                                          pickupStoreInfo: Type.Optional(
                                            Type.Object(
                                              {
                                                additionalInfo: Type.Optional(
                                                  Type.Union([
                                                    Type.String({
                                                      description: 'Additional information.',
                                                    }),
                                                    Type.Null(),
                                                  ]),
                                                ),
                                                address: Type.Optional(
                                                  Type.Union([
                                                    Type.Object(
                                                      {},
                                                      { description: 'Address information.' },
                                                    ),
                                                    Type.Null(),
                                                  ]),
                                                ),
                                                dockId: Type.Optional(
                                                  Type.Union([
                                                    Type.String({
                                                      description: 'Corresponding dock ID.',
                                                    }),
                                                    Type.Null(),
                                                  ]),
                                                ),
                                                friendlyName: Type.Optional(
                                                  Type.Union([
                                                    Type.String({ description: 'Friendly name.' }),
                                                    Type.Null(),
                                                  ]),
                                                ),
                                                isPickupStore: Type.Optional(
                                                  Type.Boolean({
                                                    description:
                                                      'Indicates whether it is the pickup store.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Information on the pickup store.' },
                                            ),
                                          ),
                                          polygonName: Type.Optional(
                                            Type.Union([
                                              Type.String({ description: 'Polygon name.' }),
                                              Type.Null(),
                                            ]),
                                          ),
                                          price: Type.Optional(
                                            Type.Integer({ description: 'Price in cents.' }),
                                          ),
                                          shippingEstimate: Type.Optional(
                                            Type.String({
                                              description:
                                                'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                            }),
                                          ),
                                          shippingEstimateDate: Type.Optional(
                                            Type.Union([
                                              Type.String({
                                                description: 'Shipping estimate date.',
                                              }),
                                              Type.Null(),
                                            ]),
                                          ),
                                          tax: Type.Optional(
                                            Type.Integer({ description: 'Tax in cents.' }),
                                          ),
                                          transitTime: Type.Optional(
                                            Type.String({
                                              description:
                                                'Transit time. For instance, "three business days" is represented as `3bd`.',
                                            }),
                                          ),
                                        }),
                                        { description: 'Information on available SLAs.' },
                                      ),
                                    ),
                                  }),
                                  {
                                    description:
                                      'List of objects containing purchase condition information on each item in the order.',
                                  },
                                ),
                              ),
                            },
                            { description: 'Purchase conditions information.' },
                          ),
                        ),
                        quantity: Type.Optional(Type.Integer({ description: 'Quantity.' })),
                        selectedDeliveryChannel: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        selectedSla: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'Selected SLA. For example, `"normal"` or `"express"`.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        shipsTo: Type.Optional(
                          Type.Array(Type.Any(), {
                            description: 'List of countries that the item may be shipped to.',
                          }),
                        ),
                        slas: Type.Optional(
                          Type.Array(
                            Type.Object({
                              availableDeliveryWindows: Type.Optional(
                                Type.Object(
                                  {
                                    endDateUtc: Type.Optional(
                                      Type.String({
                                        description: 'Delivery window ending day and time in UTC.',
                                      }),
                                    ),
                                    lisPrice: Type.Optional(
                                      Type.Integer({ description: 'Delivery window list price.' }),
                                    ),
                                    price: Type.Optional(
                                      Type.Integer({ description: 'Delivery window price.' }),
                                    ),
                                    startDateUtc: Type.Optional(
                                      Type.String({
                                        description:
                                          'Delivery window starting day and time in UTC.',
                                      }),
                                    ),
                                    tax: Type.Optional(
                                      Type.Integer({ description: 'Delivery window tax.' }),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object contains information about the delivery window available to the shopper.',
                                  },
                                ),
                              ),
                              deliveryChannel: Type.Optional(
                                Type.String({ description: 'Delivery channel.' }),
                              ),
                              deliveryIds: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    courierId: Type.Optional(
                                      Type.String({ description: 'Courier ID.' }),
                                    ),
                                    courierName: Type.Optional(
                                      Type.String({ description: 'Courier name.' }),
                                    ),
                                    dockId: Type.Optional(
                                      Type.String({ description: 'Warehouse ID.' }),
                                    ),
                                    quantity: Type.Optional(
                                      Type.Integer({ description: 'Quantity.' }),
                                    ),
                                    warehouseId: Type.Optional(
                                      Type.String({ description: 'Warehouse ID.' }),
                                    ),
                                  }),
                                  { description: 'Information on each delivery ID.' },
                                ),
                              ),
                              deliveryWindow: Type.Optional(
                                Type.Object(
                                  {
                                    endDateUtc: Type.Optional(
                                      Type.String({
                                        description: 'Delivery window ending day and time in UTC.',
                                      }),
                                    ),
                                    lisPrice: Type.Optional(
                                      Type.Integer({ description: 'Delivery window list price.' }),
                                    ),
                                    price: Type.Optional(
                                      Type.Integer({ description: 'Delivery window price.' }),
                                    ),
                                    startDateUtc: Type.Optional(
                                      Type.String({
                                        description:
                                          'Delivery window starting day and time in UTC.',
                                      }),
                                    ),
                                    tax: Type.Optional(
                                      Type.Integer({ description: 'Delivery window tax.' }),
                                    ),
                                  },
                                  {
                                    description:
                                      'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                  },
                                ),
                              ),
                              id: Type.Optional(Type.String({ description: 'SLA ID.' })),
                              listPrice: Type.Optional(
                                Type.Integer({ description: 'List price in cents.' }),
                              ),
                              lockTTL: Type.Optional(
                                Type.String({ description: 'Estimate date of delivery.' }),
                              ),
                              name: Type.Optional(Type.String({ description: 'SLA name.' })),
                              pickupDistance: Type.Optional(
                                Type.Integer({ description: 'Pickup point distance.' }),
                              ),
                              pickupPointId: Type.Optional(
                                Type.Union([
                                  Type.String({ description: 'Pickup point ID.' }),
                                  Type.Null(),
                                ]),
                              ),
                              pickupStoreInfo: Type.Optional(
                                Type.Object(
                                  {
                                    additionalInfo: Type.Optional(
                                      Type.Union([
                                        Type.String({ description: 'Additional information.' }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    address: Type.Optional(
                                      Type.Union([
                                        Type.Object({}, { description: 'Address information.' }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    dockId: Type.Optional(
                                      Type.Union([
                                        Type.String({ description: 'Corresponding dock ID.' }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    friendlyName: Type.Optional(
                                      Type.Union([
                                        Type.String({ description: 'Friendly name.' }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    isPickupStore: Type.Optional(
                                      Type.Boolean({
                                        description: 'Indicates whether it is the pickup store.',
                                      }),
                                    ),
                                  },
                                  { description: 'Information on the pickup store.' },
                                ),
                              ),
                              polygonName: Type.Optional(
                                Type.Union([
                                  Type.String({ description: 'Polygon name.' }),
                                  Type.Null(),
                                ]),
                              ),
                              price: Type.Optional(
                                Type.Integer({ description: 'Price in cents.' }),
                              ),
                              shippingEstimate: Type.Optional(
                                Type.String({
                                  description:
                                    'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                }),
                              ),
                              shippingEstimateDate: Type.Optional(
                                Type.Union([
                                  Type.String({ description: 'Shipping estimate date.' }),
                                  Type.Null(),
                                ]),
                              ),
                              tax: Type.Optional(Type.Integer({ description: 'Tax in cents.' })),
                              transitTime: Type.Optional(
                                Type.String({
                                  description:
                                    'Transit time. For instance, "three business days" is represented as `3bd`.',
                                }),
                              ),
                            }),
                            { description: 'Information on available SLAs.' },
                          ),
                        ),
                        subscriptionData: Type.Optional(
                          Type.Union([
                            Type.Object({}, { description: 'Subscription information.' }),
                            Type.Null(),
                          ]),
                        ),
                        totals: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.String({ description: 'Total ID.' })),
                              name: Type.Optional(Type.String({ description: 'Total name.' })),
                              value: Type.Optional(Type.Integer({ description: 'Total value.' })),
                            }),
                            { description: 'Information on order totals.' },
                          ),
                        ),
                      }),
                      {
                        description:
                          'Array with logistics information on each item of the `items` array in the `orderForm`.',
                      },
                    ),
                  ),
                  marketingData: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {},
                        {
                          description:
                            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                        },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  paymentData: Type.Optional(
                    Type.Object(
                      {
                        availableAccounts: Type.Optional(
                          Type.Array(Type.Any(), { description: 'Available accounts.' }),
                        ),
                        availableAssociations: Type.Optional(
                          Type.Object({}, { description: 'Available associations.' }),
                        ),
                        availableTokens: Type.Optional(
                          Type.Array(Type.Any(), { description: 'Available tokens.' }),
                        ),
                        giftCardMessages: Type.Optional(
                          Type.Array(Type.Any(), { description: 'Array of gift card messages.' }),
                        ),
                        giftCards: Type.Optional(
                          Type.Array(Type.Any(), {
                            description: 'Gift card information, if it applies to the order.',
                          }),
                        ),
                        installmentOptions: Type.Optional(
                          Type.Object(
                            {
                              bin: Type.Optional(
                                Type.Union([Type.String({ description: 'Bin.' }), Type.Null()]),
                              ),
                              installments: Type.Optional(
                                Type.Object(
                                  {
                                    count: Type.Optional(
                                      Type.Integer({ description: 'Count information.' }),
                                    ),
                                    hasInterestRate: Type.Optional(
                                      Type.Boolean({
                                        description: 'Indicates whether the payment has interest.',
                                      }),
                                    ),
                                    interestRate: Type.Optional(
                                      Type.Integer({ description: 'Interest rate value.' }),
                                    ),
                                    sellerMerchantInstallments: Type.Optional(
                                      Type.Array(Type.Any(), {
                                        description: 'Seller merchant installments information.',
                                      }),
                                    ),
                                    total: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Value of the order without the interest rate. The value is shown without separating cents.',
                                      }),
                                    ),
                                  },
                                  { description: 'Installments information.' },
                                ),
                              ),
                              paymentGroupName: Type.Optional(
                                Type.String({ description: 'Payment group name.' }),
                              ),
                              paymentName: Type.Optional(
                                Type.String({ description: 'Payment name.' }),
                              ),
                              paymentSystem: Type.Optional(
                                Type.Integer({ description: 'Payment system identification.' }),
                              ),
                              value: Type.Optional(
                                Type.Integer({
                                  description: 'Total value assigned to this payment.',
                                }),
                              ),
                            },
                            { description: 'Installment options information.' },
                          ),
                        ),
                        paymentSystems: Type.Optional(
                          Type.Array(
                            Type.Object({
                              availablePayments: Type.Optional(
                                Type.Union([
                                  Type.String({ description: 'Availability of payment.' }),
                                  Type.Null(),
                                ]),
                              ),
                              description: Type.Optional(
                                Type.String({ description: 'Description.' }),
                              ),
                              displayDocument: Type.Optional(
                                Type.Boolean({
                                  description: 'Indicates whether a document is shown.',
                                }),
                              ),
                              dueDate: Type.Optional(
                                Type.String({ description: 'Payment due date.' }),
                              ),
                              groupName: Type.Optional(
                                Type.String({ description: 'Payment group name.' }),
                              ),
                              id: Type.Optional(
                                Type.Integer({ description: 'Payment system ID.' }),
                              ),
                              isCustom: Type.Optional(
                                Type.Boolean({ description: 'Indicates whether it is custom.' }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Payment system name.' }),
                              ),
                              requiresAuthentication: Type.Optional(
                                Type.Boolean({
                                  description: 'Indicates whether a authentication is required.',
                                }),
                              ),
                              requiresDocument: Type.Optional(
                                Type.Boolean({
                                  description: 'Indicates whether a document is required.',
                                }),
                              ),
                              stringId: Type.Optional(Type.String({ description: 'String ID.' })),
                              template: Type.Optional(Type.String({ description: 'Template.' })),
                              validator: Type.Optional(
                                Type.Union([
                                  Type.Object({}, { description: 'Payment system validator.' }),
                                  Type.Null(),
                                ]),
                              ),
                            }),
                            { description: 'Information on payment systems.' },
                          ),
                        ),
                        payments: Type.Optional(
                          Type.Array(Type.Any(), { description: 'Information on each payment.' }),
                        ),
                      },
                      { description: 'Payment data information.' },
                    ),
                  ),
                  postalCode: Type.Optional(
                    Type.Union([Type.String({ description: 'Postal Code.' }), Type.Null()]),
                  ),
                  ratesAndBenefitsData: Type.Optional(
                    Type.Object(
                      {
                        rateAndBenefitsIdentifiers: Type.Optional(
                          Type.Array(Type.Any(), {
                            description: 'List with rates and benefits identifiers.',
                          }),
                        ),
                        teaser: Type.Optional(
                          Type.Array(Type.Any(), {
                            description: 'List with rates and benefits teasers.',
                          }),
                        ),
                      },
                      { description: 'Information on rates and benefits that apply to the order.' },
                    ),
                  ),
                  selectableGifts: Type.Optional(
                    Type.Array(Type.Any(), {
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
    toStandardSchemaV1(
      Type.Object({
        affiliateId: Type.Optional(Type.String({ default: 'MNF' })),
        sc: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        clientProfileData: Type.Optional(
          Type.Object(
            {
              corporateDocument: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Corporate document, if the customer is a legal entity.',
                  }),
                  Type.Null(),
                ]),
              ),
              corporateName: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Company name, if the customer is a legal entity.' }),
                  Type.Null(),
                ]),
              ),
              corporatePhone: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Corporate phone number, if the customer is a legal entity.',
                  }),
                  Type.Null(),
                ]),
              ),
              customerClass: Type.Optional(
                Type.Union([Type.String({ description: 'Customer class.' }), Type.Null()]),
              ),
              document: Type.Optional(
                Type.String({
                  description: 'Document informed by the customer.',
                  examples: ['12345678900'],
                }),
              ),
              documentType: Type.Optional(
                Type.String({
                  description: 'Type of the document informed by the customer.',
                  examples: ['cpf'],
                }),
              ),
              email: Type.Optional(
                Type.String({
                  description: 'Email address.',
                  examples: ['clark.kent@example.com'],
                }),
              ),
              firstName: Type.Optional(
                Type.String({ description: 'First name.', examples: ['Clark'] }),
              ),
              isCorporate: Type.Optional(
                Type.Boolean({ description: 'Indicates whether the customer is a legal entity.' }),
              ),
              lastName: Type.Optional(
                Type.String({ description: 'Last name.', examples: ['Kent'] }),
              ),
              phone: Type.Optional(
                Type.String({ description: 'Phone number.', examples: ['+552199999999'] }),
              ),
              profileCompleteOnLoading: Type.Optional(
                Type.Boolean({ description: 'Indicates whether profile is complete on loading.' }),
              ),
              profileErrorOnLoading: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description: 'Indicates whether profile presents error on loading.',
                  }),
                  Type.Null(),
                ]),
              ),
              stateInscription: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'State inscription, if the customer is a legal entity.',
                  }),
                  Type.Null(),
                ]),
              ),
              tradeName: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Trade name, if the customer is a legal entity.' }),
                  Type.Null(),
                ]),
              ),
            },
            { description: "Customer's profile information." },
          ),
        ),
        country: Type.Optional(
          Type.String({
            description:
              'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
            examples: ['BRA'],
          }),
        ),
        geoCoordinates: Type.Optional(
          Type.Array(Type.Number({ examples: [-47.924747467041016] }), {
            description:
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
            default: [-47.924747467041016, -15.832582473754883],
          }),
        ),
        isCheckedIn: Type.Optional(
          Type.Boolean({ description: 'Indicates whether order is checked in.', default: false }),
        ),
        items: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String({ description: 'The SKU ID.', examples: ['1'] })),
              quantity: Type.Optional(
                Type.Integer({
                  description:
                    'The quantity of items of this specific SKU in the cart to be simulated.',
                  examples: [1],
                }),
              ),
              seller: Type.Optional(
                Type.String({
                  description:
                    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                  examples: ['1'],
                }),
              ),
            }),
            {
              description:
                'Array containing information about the SKUs inside the cart to be simulated.',
            },
          ),
        ),
        marketingData: Type.Optional(
          Type.Object(
            {
              coupon: Type.Optional(
                Type.String({
                  description:
                    'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                  default: 'free-shipping',
                }),
              ),
              utmCampaign: Type.Optional(
                Type.String({ description: 'UTM campaign', default: 'Black friday' }),
              ),
              utmMedium: Type.Optional(Type.String({ description: 'UTM medium.', default: 'CPC' })),
              utmSource: Type.Optional(
                Type.String({ description: 'UTM source.', default: 'Facebook' }),
              ),
              utmiCampaign: Type.Optional(
                Type.String({
                  description: 'utmi_campaign (internal utm).',
                  default: 'utmi_campaign-example',
                }),
              ),
              utmiPage: Type.Optional(
                Type.String({
                  description: 'utmi_page (internal utm).',
                  default: 'utmi_page-example',
                }),
              ),
              utmiPart: Type.Optional(
                Type.String({
                  description: 'utmi_part (internal utm).',
                  default: 'utmi_part-example',
                }),
              ),
            },
            {
              description:
                'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
            },
          ),
        ),
        postalCode: Type.Optional(
          Type.String({ description: 'Postal code.', examples: ['12345-000'] }),
        ),
        selectedSla: Type.Optional(
          Type.String({ description: 'SLA selected by the customer.', examples: ['Normal'] }),
        ),
        storeId: Type.Optional(
          Type.Union([Type.String({ description: 'ID of the store.' }), Type.Null()]),
        ),
        id: Type.Unknown(),
        quantity: Type.Unknown(),
        seller: Type.Unknown(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
