import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'country?': type('string').describe(
                  'Three letter ISO code of the country of the shipping address.',
                ),
                'items?': type(
                  type({
                    'availability?': type('string').describe('Availability.'),
                    'id?': type('string').describe('ID of the item.'),
                    'listPrice?': type('number.integer').describe('List price in cents.'),
                    'measurementUnit?': type('string').describe('Measurement unit.'),
                    'offerings?': type('unknown[]').describe(
                      'Array containing offering information.',
                    ),
                    'parentAssemblyBinding?': type('string | null').describe(
                      'Parent assembly binding.',
                    ),
                    'parentItemIndex?':
                      type('number.integer | null').describe('Parent item index.'),
                    'price?': type('number.integer').describe('Price in cents.'),
                    'priceDefinition?': type({
                      'calculatedSellingPrice?': type('number.integer').describe(
                        "Item's calculated unitary selling price in cents.",
                      ),
                      'sellingPrices?': type(
                        type({
                          'quantity?': type('number.integer').describe(
                            'Rounding quantity, meaning how many items are rounded to this value.',
                          ),
                          'value?': type('number.integer').describe(
                            'Value in cents for that specific rounding.',
                          ),
                        }),
                      )
                        .array()
                        .describe(
                          'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                        ),
                      'total?': type('number.integer').describe(
                        'Total value for all units of the item in cents.',
                      ),
                    }).describe('Price information for all units of a specific item.'),
                    'priceTags?': type(
                      type({
                        'identifier?': type('string').describe('Price tag identifier.'),
                        'isPercentual?': type('boolean').describe(
                          'Indicates whether price tag value is applied through a percentage.',
                        ),
                        'name?': type('string').describe('Price tag name.'),
                        'owner?': type('string').describe(
                          'Identification of the responsible for the price tag.',
                        ),
                        'rawValue?': type('number.integer').describe('Price tag raw value.'),
                        'value?': type('number.integer').describe('Price tag value.'),
                      }),
                    )
                      .array()
                      .describe(
                        'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                      ),
                    'priceValidUntil?': type('string').describe('Price expiration date and time.'),
                    'quantity?': type('number.integer').describe(
                      'The quantity of the item the cart.',
                    ),
                    'requestIndex?': type('number.integer').describe('Request index information.'),
                    'rewardValue?': type('number.integer').describe('Reward value in cents.'),
                    'seller?': type('string').describe('The seller responsible for the SKU.'),
                    'sellerChain?': type(type('string').describe('Seller.'))
                      .array()
                      .describe(
                        'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                      ),
                    'sellingPrice?': type('number.integer').describe(
                      'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                    ),
                    'tax?': type('number.integer').describe('Tax value in cents.'),
                    'unitMultiplier?': type('number.integer').describe('Unit multiplier.'),
                  }),
                )
                  .array()
                  .describe('Information on each item in the cart.'),
                'logisticsInfo?': type(
                  type({
                    'addressId?': type('string | null').describe('Address ID.'),
                    'deliveryChannels?': type(
                      type({ 'id?': type('string').describe('Delivery channel ID.') }),
                    )
                      .array()
                      .describe('List of available delivery channels.'),
                    'itemIndex?': type('number.integer').describe('Index of item in items array.'),
                    'itemMetadata?': type({
                      'items?': type(
                        type({
                          'assemblyOptions?': type({
                            'composition?': type('string | null').describe(
                              'Composition information.',
                            ),
                            'id?': type('string').describe('Item ID.'),
                            'inputValues?': type({}).describe('Input values information.'),
                            'name?': type('string').describe('Item name.'),
                            'required?': type('boolean').describe(
                              'Indicates whether the item is required.',
                            ),
                          }).describe('Assembly options information.'),
                          'id?': type('string').describe('Item ID.'),
                          'seller?': type('string').describe('Seller.'),
                        }),
                      )
                        .array()
                        .describe('List of objects containing metadata on each item in the order.'),
                    }).describe('Item metadata.'),
                    'messages?': type('unknown[]').describe(
                      'Array containing an object for each message generated by our servers while processing the request.',
                    ),
                    'pickupPoints?': type('unknown[]').describe(
                      'Array containing pickup points information.',
                    ),
                    'purchaseConditions?': type({
                      'itemPurchaseConditions?': type(
                        type({
                          'id?': type('string').describe('Item ID.'),
                          'listPrice?': type('number.integer').describe('List price in cents.'),
                          'price?': type('number.integer').describe('Price in cents.'),
                          'seller?': type('string').describe('Seller.'),
                          'sellerChain?': type('unknown[]').describe(
                            'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                          ),
                          'slas?': type(
                            type({
                              'availableDeliveryWindows?': type({
                                'endDateUtc?': type('string').describe(
                                  'Delivery window ending day and time in UTC.',
                                ),
                                'lisPrice?': type('number.integer').describe(
                                  'Delivery window list price.',
                                ),
                                'price?': type('number.integer').describe('Delivery window price.'),
                                'startDateUtc?': type('string').describe(
                                  'Delivery window starting day and time in UTC.',
                                ),
                                'tax?': type('number.integer').describe('Delivery window tax.'),
                              }).describe(
                                'This object contains information about the delivery window available to the shopper.',
                              ),
                              'deliveryChannel?': type('string').describe('Delivery channel.'),
                              'deliveryIds?': type(
                                type({
                                  'courierId?': type('string').describe('Courier ID.'),
                                  'courierName?': type('string').describe('Courier name.'),
                                  'dockId?': type('string').describe('Warehouse ID.'),
                                  'quantity?': type('number.integer').describe('Quantity.'),
                                  'warehouseId?': type('string').describe('Warehouse ID.'),
                                }),
                              )
                                .array()
                                .describe('Information on each delivery ID.'),
                              'deliveryWindow?': type({
                                'endDateUtc?': type('string').describe(
                                  'Delivery window ending day and time in UTC.',
                                ),
                                'lisPrice?': type('number.integer').describe(
                                  'Delivery window list price.',
                                ),
                                'price?': type('number.integer').describe('Delivery window price.'),
                                'startDateUtc?': type('string').describe(
                                  'Delivery window starting day and time in UTC.',
                                ),
                                'tax?': type('number.integer').describe('Delivery window tax.'),
                              }).describe(
                                'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                              ),
                              'id?': type('string').describe('SLA ID.'),
                              'listPrice?': type('number.integer').describe('List price in cents.'),
                              'lockTTL?': type('string').describe('Estimate date of delivery.'),
                              'name?': type('string').describe('SLA name.'),
                              'pickupDistance?':
                                type('number.integer').describe('Pickup point distance.'),
                              'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                              'pickupStoreInfo?': type({
                                'additionalInfo?':
                                  type('string | null').describe('Additional information.'),
                                'address?': type(type({}))
                                  .or('null')
                                  .describe('Address information.'),
                                'dockId?': type('string | null').describe('Corresponding dock ID.'),
                                'friendlyName?': type('string | null').describe('Friendly name.'),
                                'isPickupStore?': type('boolean').describe(
                                  'Indicates whether it is the pickup store.',
                                ),
                              }).describe('Information on the pickup store.'),
                              'polygonName?': type('string | null').describe('Polygon name.'),
                              'price?': type('number.integer').describe('Price in cents.'),
                              'shippingEstimate?': type('string').describe(
                                'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                              ),
                              'shippingEstimateDate?':
                                type('string | null').describe('Shipping estimate date.'),
                              'tax?': type('number.integer').describe('Tax in cents.'),
                              'transitTime?': type('string').describe(
                                'Transit time. For instance, "three business days" is represented as `3bd`.',
                              ),
                            }),
                          )
                            .array()
                            .describe('Information on available SLAs.'),
                        }),
                      )
                        .array()
                        .describe(
                          'List of objects containing purchase condition information on each item in the order.',
                        ),
                    }).describe('Purchase conditions information.'),
                    'quantity?': type('number.integer').describe('Quantity.'),
                    'selectedDeliveryChannel?': type('string | null').describe(
                      'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                    ),
                    'selectedSla?': type('string | null').describe(
                      'Selected SLA. For example, `"normal"` or `"express"`.',
                    ),
                    'shipsTo?': type('unknown[]').describe(
                      'List of countries that the item may be shipped to.',
                    ),
                    'slas?': type(
                      type({
                        'availableDeliveryWindows?': type({
                          'endDateUtc?': type('string').describe(
                            'Delivery window ending day and time in UTC.',
                          ),
                          'lisPrice?': type('number.integer').describe(
                            'Delivery window list price.',
                          ),
                          'price?': type('number.integer').describe('Delivery window price.'),
                          'startDateUtc?': type('string').describe(
                            'Delivery window starting day and time in UTC.',
                          ),
                          'tax?': type('number.integer').describe('Delivery window tax.'),
                        }).describe(
                          'This object contains information about the delivery window available to the shopper.',
                        ),
                        'deliveryChannel?': type('string').describe('Delivery channel.'),
                        'deliveryIds?': type(
                          type({
                            'courierId?': type('string').describe('Courier ID.'),
                            'courierName?': type('string').describe('Courier name.'),
                            'dockId?': type('string').describe('Warehouse ID.'),
                            'quantity?': type('number.integer').describe('Quantity.'),
                            'warehouseId?': type('string').describe('Warehouse ID.'),
                          }),
                        )
                          .array()
                          .describe('Information on each delivery ID.'),
                        'deliveryWindow?': type({
                          'endDateUtc?': type('string').describe(
                            'Delivery window ending day and time in UTC.',
                          ),
                          'lisPrice?': type('number.integer').describe(
                            'Delivery window list price.',
                          ),
                          'price?': type('number.integer').describe('Delivery window price.'),
                          'startDateUtc?': type('string').describe(
                            'Delivery window starting day and time in UTC.',
                          ),
                          'tax?': type('number.integer').describe('Delivery window tax.'),
                        }).describe(
                          'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                        ),
                        'id?': type('string').describe('SLA ID.'),
                        'listPrice?': type('number.integer').describe('List price in cents.'),
                        'lockTTL?': type('string').describe('Estimate date of delivery.'),
                        'name?': type('string').describe('SLA name.'),
                        'pickupDistance?':
                          type('number.integer').describe('Pickup point distance.'),
                        'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                        'pickupStoreInfo?': type({
                          'additionalInfo?':
                            type('string | null').describe('Additional information.'),
                          'address?': type(type({})).or('null').describe('Address information.'),
                          'dockId?': type('string | null').describe('Corresponding dock ID.'),
                          'friendlyName?': type('string | null').describe('Friendly name.'),
                          'isPickupStore?': type('boolean').describe(
                            'Indicates whether it is the pickup store.',
                          ),
                        }).describe('Information on the pickup store.'),
                        'polygonName?': type('string | null').describe('Polygon name.'),
                        'price?': type('number.integer').describe('Price in cents.'),
                        'shippingEstimate?': type('string').describe(
                          'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                        ),
                        'shippingEstimateDate?':
                          type('string | null').describe('Shipping estimate date.'),
                        'tax?': type('number.integer').describe('Tax in cents.'),
                        'transitTime?': type('string').describe(
                          'Transit time. For instance, "three business days" is represented as `3bd`.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Information on available SLAs.'),
                    'subscriptionData?': type(type({}))
                      .or('null')
                      .describe('Subscription information.'),
                    'totals?': type(
                      type({
                        'id?': type('string').describe('Total ID.'),
                        'name?': type('string').describe('Total name.'),
                        'value?': type('number.integer').describe('Total value.'),
                      }),
                    )
                      .array()
                      .describe('Information on order totals.'),
                  }),
                )
                  .array()
                  .describe(
                    'Array with logistics information on each item of the `items` array in the `orderForm`.',
                  ),
                'marketingData?': type(type({}))
                  .or('null')
                  .describe(
                    'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                  ),
                'paymentData?': type({
                  'availableAccounts?': type('unknown[]').describe('Available accounts.'),
                  'availableAssociations?': type({}).describe('Available associations.'),
                  'availableTokens?': type('unknown[]').describe('Available tokens.'),
                  'giftCardMessages?': type('unknown[]').describe('Array of gift card messages.'),
                  'giftCards?': type('unknown[]').describe(
                    'Gift card information, if it applies to the order.',
                  ),
                  'installmentOptions?': type({
                    'bin?': type('string | null').describe('Bin.'),
                    'installments?': type({
                      'count?': type('number.integer').describe('Count information.'),
                      'hasInterestRate?': type('boolean').describe(
                        'Indicates whether the payment has interest.',
                      ),
                      'interestRate?': type('number.integer').describe('Interest rate value.'),
                      'sellerMerchantInstallments?': type('unknown[]').describe(
                        'Seller merchant installments information.',
                      ),
                      'total?': type('number.integer').describe(
                        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                      ),
                      'value?': type('number.integer').describe(
                        'Value of the order without the interest rate. The value is shown without separating cents.',
                      ),
                    }).describe('Installments information.'),
                    'paymentGroupName?': type('string').describe('Payment group name.'),
                    'paymentName?': type('string').describe('Payment name.'),
                    'paymentSystem?': type('number.integer').describe(
                      'Payment system identification.',
                    ),
                    'value?': type('number.integer').describe(
                      'Total value assigned to this payment.',
                    ),
                  }).describe('Installment options information.'),
                  'paymentSystems?': type(
                    type({
                      'availablePayments?': type('string | null').describe(
                        'Availability of payment.',
                      ),
                      'description?': type('string').describe('Description.'),
                      'displayDocument?': type('boolean').describe(
                        'Indicates whether a document is shown.',
                      ),
                      'dueDate?': type('string').describe('Payment due date.'),
                      'groupName?': type('string').describe('Payment group name.'),
                      'id?': type('number.integer').describe('Payment system ID.'),
                      'isCustom?': type('boolean').describe('Indicates whether it is custom.'),
                      'name?': type('string').describe('Payment system name.'),
                      'requiresAuthentication?': type('boolean').describe(
                        'Indicates whether a authentication is required.',
                      ),
                      'requiresDocument?': type('boolean').describe(
                        'Indicates whether a document is required.',
                      ),
                      'stringId?': type('string').describe('String ID.'),
                      'template?': type('string').describe('Template.'),
                      'validator?': type(type({})).or('null').describe('Payment system validator.'),
                    }),
                  )
                    .array()
                    .describe('Information on payment systems.'),
                  'payments?': type('unknown[]').describe('Information on each payment.'),
                }).describe('Payment data information.'),
                'postalCode?': type('string | null').describe('Postal Code.'),
                'ratesAndBenefitsData?': type({
                  'rateAndBenefitsIdentifiers?': type('unknown[]').describe(
                    'List with rates and benefits identifiers.',
                  ),
                  'teaser?': type('unknown[]').describe('List with rates and benefits teasers.'),
                }).describe('Information on rates and benefits that apply to the order.'),
                'selectableGifts?': type('unknown[]').describe(
                  'Array containing the data of the item selected as a gift.',
                ),
              }),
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
    type({
      'affiliateId?': 'string',
      'sc?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  validator('header', type({ 'content-type': 'string', accept: 'string' })),
  validator(
    'json',
    type({
      'clientProfileData?': type({
        'corporateDocument?': type('string | null').describe(
          'Corporate document, if the customer is a legal entity.',
        ),
        'corporateName?': type('string | null').describe(
          'Company name, if the customer is a legal entity.',
        ),
        'corporatePhone?': type('string | null').describe(
          'Corporate phone number, if the customer is a legal entity.',
        ),
        'customerClass?': type('string | null').describe('Customer class.'),
        'document?': type('string').describe('Document informed by the customer.'),
        'documentType?': type('string').describe('Type of the document informed by the customer.'),
        'email?': type('string').describe('Email address.'),
        'firstName?': type('string').describe('First name.'),
        'isCorporate?': type('boolean').describe(
          'Indicates whether the customer is a legal entity.',
        ),
        'lastName?': type('string').describe('Last name.'),
        'phone?': type('string').describe('Phone number.'),
        'profileCompleteOnLoading?': type('boolean').describe(
          'Indicates whether profile is complete on loading.',
        ),
        'profileErrorOnLoading?': type('boolean | null').describe(
          'Indicates whether profile presents error on loading.',
        ),
        'stateInscription?': type('string | null').describe(
          'State inscription, if the customer is a legal entity.',
        ),
        'tradeName?': type('string | null').describe(
          'Trade name, if the customer is a legal entity.',
        ),
      }).describe("Customer's profile information."),
      'country?': type('string').describe(
        'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
      ),
      'geoCoordinates?': type('number[]').describe(
        'Array containing two floats with geocoordinates, first longitude, then latitude.',
      ),
      'isCheckedIn?': type('boolean').describe('Indicates whether order is checked in.'),
      'items?': type(
        type({
          'id?': type('string').describe('The SKU ID.'),
          'quantity?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe('The quantity of items of this specific SKU in the cart to be simulated.'),
          'seller?': type('string').describe(
            'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
          ),
        }),
      )
        .array()
        .describe('Array containing information about the SKUs inside the cart to be simulated.'),
      'marketingData?': type({
        'coupon?': type('string').describe(
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        ),
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string').describe('utmi_campaign (internal utm).'),
        'utmiPage?': type('string').describe('utmi_page (internal utm).'),
        'utmiPart?': type('string').describe('utmi_part (internal utm).'),
      }).describe(
        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      ),
      'postalCode?': type('string').describe('Postal code.'),
      'selectedSla?': type('string').describe('SLA selected by the customer.'),
      'storeId?': type('string | null').describe('ID of the store.'),
      id: 'unknown',
      quantity: 'unknown',
      seller: 'unknown',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
