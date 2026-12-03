import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  country: v.pipe(
                    v.string(),
                    v.description('Three letter ISO code of the country of the shipping address.'),
                  ),
                  items: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          availability: v.pipe(v.string(), v.description('Availability.')),
                          id: v.pipe(v.string(), v.description('ID of the item.')),
                          listPrice: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('List price in cents.'),
                          ),
                          measurementUnit: v.pipe(v.string(), v.description('Measurement unit.')),
                          offerings: v.pipe(
                            v.array(v.any()),
                            v.description('Array containing offering information.'),
                          ),
                          parentAssemblyBinding: v.pipe(
                            v.nullable(v.string()),
                            v.description('Parent assembly binding.'),
                          ),
                          parentItemIndex: v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description('Parent item index.'),
                          ),
                          price: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Price in cents.'),
                          ),
                          priceDefinition: v.pipe(
                            v.partial(
                              v.object({
                                calculatedSellingPrice: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    "Item's calculated unitary selling price in cents.",
                                  ),
                                ),
                                sellingPrices: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        quantity: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            'Rounding quantity, meaning how many items are rounded to this value.',
                                          ),
                                        ),
                                        value: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            'Value in cents for that specific rounding.',
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description(
                                    'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                                  ),
                                ),
                                total: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Total value for all units of the item in cents.'),
                                ),
                              }),
                            ),
                            v.description('Price information for all units of a specific item.'),
                          ),
                          priceTags: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  identifier: v.pipe(
                                    v.string(),
                                    v.description('Price tag identifier.'),
                                  ),
                                  isPercentual: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Indicates whether price tag value is applied through a percentage.',
                                    ),
                                  ),
                                  name: v.pipe(v.string(), v.description('Price tag name.')),
                                  owner: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Identification of the responsible for the price tag.',
                                    ),
                                  ),
                                  rawValue: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Price tag raw value.'),
                                  ),
                                  value: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Price tag value.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                            ),
                          ),
                          priceValidUntil: v.pipe(
                            v.string(),
                            v.description('Price expiration date and time.'),
                          ),
                          quantity: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The quantity of the item the cart.'),
                          ),
                          requestIndex: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Request index information.'),
                          ),
                          rewardValue: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Reward value in cents.'),
                          ),
                          seller: v.pipe(
                            v.string(),
                            v.description('The seller responsible for the SKU.'),
                          ),
                          sellerChain: v.pipe(
                            v.array(v.pipe(v.string(), v.description('Seller.'))),
                            v.description(
                              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                            ),
                          ),
                          sellingPrice: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                            ),
                          ),
                          tax: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Tax value in cents.'),
                          ),
                          unitMultiplier: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Unit multiplier.'),
                          ),
                        }),
                      ),
                    ),
                    v.description('Information on each item in the cart.'),
                  ),
                  logisticsInfo: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          addressId: v.pipe(v.nullable(v.string()), v.description('Address ID.')),
                          deliveryChannels: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  id: v.pipe(v.string(), v.description('Delivery channel ID.')),
                                }),
                              ),
                            ),
                            v.description('List of available delivery channels.'),
                          ),
                          itemIndex: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Index of item in items array.'),
                          ),
                          itemMetadata: v.pipe(
                            v.partial(
                              v.object({
                                items: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        assemblyOptions: v.pipe(
                                          v.partial(
                                            v.object({
                                              composition: v.pipe(
                                                v.nullable(v.string()),
                                                v.description('Composition information.'),
                                              ),
                                              id: v.pipe(v.string(), v.description('Item ID.')),
                                              inputValues: v.pipe(
                                                v.object({}),
                                                v.description('Input values information.'),
                                              ),
                                              name: v.pipe(v.string(), v.description('Item name.')),
                                              required: v.pipe(
                                                v.boolean(),
                                                v.description(
                                                  'Indicates whether the item is required.',
                                                ),
                                              ),
                                            }),
                                          ),
                                          v.description('Assembly options information.'),
                                        ),
                                        id: v.pipe(v.string(), v.description('Item ID.')),
                                        seller: v.pipe(v.string(), v.description('Seller.')),
                                      }),
                                    ),
                                  ),
                                  v.description(
                                    'List of objects containing metadata on each item in the order.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Item metadata.'),
                          ),
                          messages: v.pipe(
                            v.array(v.any()),
                            v.description(
                              'Array containing an object for each message generated by our servers while processing the request.',
                            ),
                          ),
                          pickupPoints: v.pipe(
                            v.array(v.any()),
                            v.description('Array containing pickup points information.'),
                          ),
                          purchaseConditions: v.pipe(
                            v.partial(
                              v.object({
                                itemPurchaseConditions: v.pipe(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Item ID.')),
                                        listPrice: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('List price in cents.'),
                                        ),
                                        price: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Price in cents.'),
                                        ),
                                        seller: v.pipe(v.string(), v.description('Seller.')),
                                        sellerChain: v.pipe(
                                          v.array(v.any()),
                                          v.description(
                                            'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                                          ),
                                        ),
                                        slas: v.pipe(
                                          v.array(
                                            v.partial(
                                              v.object({
                                                availableDeliveryWindows: v.pipe(
                                                  v.partial(
                                                    v.object({
                                                      endDateUtc: v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'Delivery window ending day and time in UTC.',
                                                        ),
                                                      ),
                                                      lisPrice: v.pipe(
                                                        v.pipe(v.number(), v.integer()),
                                                        v.description(
                                                          'Delivery window list price.',
                                                        ),
                                                      ),
                                                      price: v.pipe(
                                                        v.pipe(v.number(), v.integer()),
                                                        v.description('Delivery window price.'),
                                                      ),
                                                      startDateUtc: v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'Delivery window starting day and time in UTC.',
                                                        ),
                                                      ),
                                                      tax: v.pipe(
                                                        v.pipe(v.number(), v.integer()),
                                                        v.description('Delivery window tax.'),
                                                      ),
                                                    }),
                                                  ),
                                                  v.description(
                                                    'This object contains information about the delivery window available to the shopper.',
                                                  ),
                                                ),
                                                deliveryChannel: v.pipe(
                                                  v.string(),
                                                  v.description('Delivery channel.'),
                                                ),
                                                deliveryIds: v.pipe(
                                                  v.array(
                                                    v.partial(
                                                      v.object({
                                                        courierId: v.pipe(
                                                          v.string(),
                                                          v.description('Courier ID.'),
                                                        ),
                                                        courierName: v.pipe(
                                                          v.string(),
                                                          v.description('Courier name.'),
                                                        ),
                                                        dockId: v.pipe(
                                                          v.string(),
                                                          v.description('Warehouse ID.'),
                                                        ),
                                                        quantity: v.pipe(
                                                          v.pipe(v.number(), v.integer()),
                                                          v.description('Quantity.'),
                                                        ),
                                                        warehouseId: v.pipe(
                                                          v.string(),
                                                          v.description('Warehouse ID.'),
                                                        ),
                                                      }),
                                                    ),
                                                  ),
                                                  v.description('Information on each delivery ID.'),
                                                ),
                                                deliveryWindow: v.pipe(
                                                  v.partial(
                                                    v.object({
                                                      endDateUtc: v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'Delivery window ending day and time in UTC.',
                                                        ),
                                                      ),
                                                      lisPrice: v.pipe(
                                                        v.pipe(v.number(), v.integer()),
                                                        v.description(
                                                          'Delivery window list price.',
                                                        ),
                                                      ),
                                                      price: v.pipe(
                                                        v.pipe(v.number(), v.integer()),
                                                        v.description('Delivery window price.'),
                                                      ),
                                                      startDateUtc: v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'Delivery window starting day and time in UTC.',
                                                        ),
                                                      ),
                                                      tax: v.pipe(
                                                        v.pipe(v.number(), v.integer()),
                                                        v.description('Delivery window tax.'),
                                                      ),
                                                    }),
                                                  ),
                                                  v.description(
                                                    'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                                  ),
                                                ),
                                                id: v.pipe(v.string(), v.description('SLA ID.')),
                                                listPrice: v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description('List price in cents.'),
                                                ),
                                                lockTTL: v.pipe(
                                                  v.string(),
                                                  v.description('Estimate date of delivery.'),
                                                ),
                                                name: v.pipe(
                                                  v.string(),
                                                  v.description('SLA name.'),
                                                ),
                                                pickupDistance: v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description('Pickup point distance.'),
                                                ),
                                                pickupPointId: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Pickup point ID.'),
                                                ),
                                                pickupStoreInfo: v.pipe(
                                                  v.partial(
                                                    v.object({
                                                      additionalInfo: v.pipe(
                                                        v.nullable(v.string()),
                                                        v.description('Additional information.'),
                                                      ),
                                                      address: v.pipe(
                                                        v.nullable(v.object({})),
                                                        v.description('Address information.'),
                                                      ),
                                                      dockId: v.pipe(
                                                        v.nullable(v.string()),
                                                        v.description('Corresponding dock ID.'),
                                                      ),
                                                      friendlyName: v.pipe(
                                                        v.nullable(v.string()),
                                                        v.description('Friendly name.'),
                                                      ),
                                                      isPickupStore: v.pipe(
                                                        v.boolean(),
                                                        v.description(
                                                          'Indicates whether it is the pickup store.',
                                                        ),
                                                      ),
                                                    }),
                                                  ),
                                                  v.description('Information on the pickup store.'),
                                                ),
                                                polygonName: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Polygon name.'),
                                                ),
                                                price: v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description('Price in cents.'),
                                                ),
                                                shippingEstimate: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                                  ),
                                                ),
                                                shippingEstimateDate: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Shipping estimate date.'),
                                                ),
                                                tax: v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description('Tax in cents.'),
                                                ),
                                                transitTime: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    'Transit time. For instance, "three business days" is represented as `3bd`.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                          ),
                                          v.description('Information on available SLAs.'),
                                        ),
                                      }),
                                    ),
                                  ),
                                  v.description(
                                    'List of objects containing purchase condition information on each item in the order.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Purchase conditions information.'),
                          ),
                          quantity: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Quantity.'),
                          ),
                          selectedDeliveryChannel: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                            ),
                          ),
                          selectedSla: v.pipe(
                            v.nullable(v.string()),
                            v.description('Selected SLA. For example, `"normal"` or `"express"`.'),
                          ),
                          shipsTo: v.pipe(
                            v.array(v.any()),
                            v.description('List of countries that the item may be shipped to.'),
                          ),
                          slas: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  availableDeliveryWindows: v.pipe(
                                    v.partial(
                                      v.object({
                                        endDateUtc: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Delivery window ending day and time in UTC.',
                                          ),
                                        ),
                                        lisPrice: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Delivery window list price.'),
                                        ),
                                        price: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Delivery window price.'),
                                        ),
                                        startDateUtc: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Delivery window starting day and time in UTC.',
                                          ),
                                        ),
                                        tax: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Delivery window tax.'),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'This object contains information about the delivery window available to the shopper.',
                                    ),
                                  ),
                                  deliveryChannel: v.pipe(
                                    v.string(),
                                    v.description('Delivery channel.'),
                                  ),
                                  deliveryIds: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          courierId: v.pipe(
                                            v.string(),
                                            v.description('Courier ID.'),
                                          ),
                                          courierName: v.pipe(
                                            v.string(),
                                            v.description('Courier name.'),
                                          ),
                                          dockId: v.pipe(
                                            v.string(),
                                            v.description('Warehouse ID.'),
                                          ),
                                          quantity: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Quantity.'),
                                          ),
                                          warehouseId: v.pipe(
                                            v.string(),
                                            v.description('Warehouse ID.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on each delivery ID.'),
                                  ),
                                  deliveryWindow: v.pipe(
                                    v.partial(
                                      v.object({
                                        endDateUtc: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Delivery window ending day and time in UTC.',
                                          ),
                                        ),
                                        lisPrice: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Delivery window list price.'),
                                        ),
                                        price: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Delivery window price.'),
                                        ),
                                        startDateUtc: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Delivery window starting day and time in UTC.',
                                          ),
                                        ),
                                        tax: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Delivery window tax.'),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                    ),
                                  ),
                                  id: v.pipe(v.string(), v.description('SLA ID.')),
                                  listPrice: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('List price in cents.'),
                                  ),
                                  lockTTL: v.pipe(
                                    v.string(),
                                    v.description('Estimate date of delivery.'),
                                  ),
                                  name: v.pipe(v.string(), v.description('SLA name.')),
                                  pickupDistance: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Pickup point distance.'),
                                  ),
                                  pickupPointId: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Pickup point ID.'),
                                  ),
                                  pickupStoreInfo: v.pipe(
                                    v.partial(
                                      v.object({
                                        additionalInfo: v.pipe(
                                          v.nullable(v.string()),
                                          v.description('Additional information.'),
                                        ),
                                        address: v.pipe(
                                          v.nullable(v.object({})),
                                          v.description('Address information.'),
                                        ),
                                        dockId: v.pipe(
                                          v.nullable(v.string()),
                                          v.description('Corresponding dock ID.'),
                                        ),
                                        friendlyName: v.pipe(
                                          v.nullable(v.string()),
                                          v.description('Friendly name.'),
                                        ),
                                        isPickupStore: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'Indicates whether it is the pickup store.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Information on the pickup store.'),
                                  ),
                                  polygonName: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Polygon name.'),
                                  ),
                                  price: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Price in cents.'),
                                  ),
                                  shippingEstimate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                    ),
                                  ),
                                  shippingEstimateDate: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Shipping estimate date.'),
                                  ),
                                  tax: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Tax in cents.'),
                                  ),
                                  transitTime: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Transit time. For instance, "three business days" is represented as `3bd`.',
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Information on available SLAs.'),
                          ),
                          subscriptionData: v.pipe(
                            v.nullable(v.object({})),
                            v.description('Subscription information.'),
                          ),
                          totals: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  id: v.pipe(v.string(), v.description('Total ID.')),
                                  name: v.pipe(v.string(), v.description('Total name.')),
                                  value: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Total value.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Information on order totals.'),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'Array with logistics information on each item of the `items` array in the `orderForm`.',
                    ),
                  ),
                  marketingData: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                    ),
                  ),
                  paymentData: v.pipe(
                    v.partial(
                      v.object({
                        availableAccounts: v.pipe(
                          v.array(v.any()),
                          v.description('Available accounts.'),
                        ),
                        availableAssociations: v.pipe(
                          v.object({}),
                          v.description('Available associations.'),
                        ),
                        availableTokens: v.pipe(
                          v.array(v.any()),
                          v.description('Available tokens.'),
                        ),
                        giftCardMessages: v.pipe(
                          v.array(v.any()),
                          v.description('Array of gift card messages.'),
                        ),
                        giftCards: v.pipe(
                          v.array(v.any()),
                          v.description('Gift card information, if it applies to the order.'),
                        ),
                        installmentOptions: v.pipe(
                          v.partial(
                            v.object({
                              bin: v.pipe(v.nullable(v.string()), v.description('Bin.')),
                              installments: v.pipe(
                                v.partial(
                                  v.object({
                                    count: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Count information.'),
                                    ),
                                    hasInterestRate: v.pipe(
                                      v.boolean(),
                                      v.description('Indicates whether the payment has interest.'),
                                    ),
                                    interestRate: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Interest rate value.'),
                                    ),
                                    sellerMerchantInstallments: v.pipe(
                                      v.array(v.any()),
                                      v.description('Seller merchant installments information.'),
                                    ),
                                    total: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                                      ),
                                    ),
                                    value: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Value of the order without the interest rate. The value is shown without separating cents.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Installments information.'),
                              ),
                              paymentGroupName: v.pipe(
                                v.string(),
                                v.description('Payment group name.'),
                              ),
                              paymentName: v.pipe(v.string(), v.description('Payment name.')),
                              paymentSystem: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Payment system identification.'),
                              ),
                              value: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Total value assigned to this payment.'),
                              ),
                            }),
                          ),
                          v.description('Installment options information.'),
                        ),
                        paymentSystems: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                availablePayments: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Availability of payment.'),
                                ),
                                description: v.pipe(v.string(), v.description('Description.')),
                                displayDocument: v.pipe(
                                  v.boolean(),
                                  v.description('Indicates whether a document is shown.'),
                                ),
                                dueDate: v.pipe(v.string(), v.description('Payment due date.')),
                                groupName: v.pipe(v.string(), v.description('Payment group name.')),
                                id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Payment system ID.'),
                                ),
                                isCustom: v.pipe(
                                  v.boolean(),
                                  v.description('Indicates whether it is custom.'),
                                ),
                                name: v.pipe(v.string(), v.description('Payment system name.')),
                                requiresAuthentication: v.pipe(
                                  v.boolean(),
                                  v.description('Indicates whether a authentication is required.'),
                                ),
                                requiresDocument: v.pipe(
                                  v.boolean(),
                                  v.description('Indicates whether a document is required.'),
                                ),
                                stringId: v.pipe(v.string(), v.description('String ID.')),
                                template: v.pipe(v.string(), v.description('Template.')),
                                validator: v.pipe(
                                  v.nullable(v.object({})),
                                  v.description('Payment system validator.'),
                                ),
                              }),
                            ),
                          ),
                          v.description('Information on payment systems.'),
                        ),
                        payments: v.pipe(
                          v.array(v.any()),
                          v.description('Information on each payment.'),
                        ),
                      }),
                    ),
                    v.description('Payment data information.'),
                  ),
                  postalCode: v.pipe(v.nullable(v.string()), v.description('Postal Code.')),
                  ratesAndBenefitsData: v.pipe(
                    v.partial(
                      v.object({
                        rateAndBenefitsIdentifiers: v.pipe(
                          v.array(v.any()),
                          v.description('List with rates and benefits identifiers.'),
                        ),
                        teaser: v.pipe(
                          v.array(v.any()),
                          v.description('List with rates and benefits teasers.'),
                        ),
                      }),
                    ),
                    v.description('Information on rates and benefits that apply to the order.'),
                  ),
                  selectableGifts: v.pipe(
                    v.array(v.any()),
                    v.description('Array containing the data of the item selected as a gift.'),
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
    v.object({
      affiliateId: v.optional(v.string(), 'MNF'),
      sc: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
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
    v.pipe(
      v.looseObject({
        clientProfileData: v.optional(
          v.pipe(
            v.partial(
              v.object({
                corporateDocument: v.pipe(
                  v.nullable(v.string()),
                  v.description('Corporate document, if the customer is a legal entity.'),
                ),
                corporateName: v.pipe(
                  v.nullable(v.string()),
                  v.description('Company name, if the customer is a legal entity.'),
                ),
                corporatePhone: v.pipe(
                  v.nullable(v.string()),
                  v.description('Corporate phone number, if the customer is a legal entity.'),
                ),
                customerClass: v.pipe(v.nullable(v.string()), v.description('Customer class.')),
                document: v.pipe(
                  v.string(),
                  v.description('Document informed by the customer.'),
                  v.metadata({ examples: ['12345678900'] }),
                ),
                documentType: v.pipe(
                  v.string(),
                  v.description('Type of the document informed by the customer.'),
                  v.metadata({ examples: ['cpf'] }),
                ),
                email: v.pipe(
                  v.string(),
                  v.description('Email address.'),
                  v.metadata({ examples: ['clark.kent@example.com'] }),
                ),
                firstName: v.pipe(
                  v.string(),
                  v.description('First name.'),
                  v.metadata({ examples: ['Clark'] }),
                ),
                isCorporate: v.pipe(
                  v.boolean(),
                  v.description('Indicates whether the customer is a legal entity.'),
                ),
                lastName: v.pipe(
                  v.string(),
                  v.description('Last name.'),
                  v.metadata({ examples: ['Kent'] }),
                ),
                phone: v.pipe(
                  v.string(),
                  v.description('Phone number.'),
                  v.metadata({ examples: ['+552199999999'] }),
                ),
                profileCompleteOnLoading: v.pipe(
                  v.boolean(),
                  v.description('Indicates whether profile is complete on loading.'),
                ),
                profileErrorOnLoading: v.pipe(
                  v.nullable(v.boolean()),
                  v.description('Indicates whether profile presents error on loading.'),
                ),
                stateInscription: v.pipe(
                  v.nullable(v.string()),
                  v.description('State inscription, if the customer is a legal entity.'),
                ),
                tradeName: v.pipe(
                  v.nullable(v.string()),
                  v.description('Trade name, if the customer is a legal entity.'),
                ),
              }),
            ),
            v.description("Customer's profile information."),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
            ),
            v.metadata({ examples: ['BRA'] }),
          ),
        ),
        geoCoordinates: v.pipe(
          v.optional(
            v.array(v.pipe(v.number(), v.metadata({ examples: [-47.924747467041016] }))),
            [-47.924747467041016, -15.832582473754883],
          ),
          v.description(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
        ),
        isCheckedIn: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether order is checked in.'),
        ),
        items: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The SKU ID.'),
                    v.metadata({ examples: ['1'] }),
                  ),
                  quantity: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
                }),
              ),
            ),
            v.description(
              'Array containing information about the SKUs inside the cart to be simulated.',
            ),
          ),
        ),
        marketingData: v.optional(
          v.pipe(
            v.object({
              coupon: v.pipe(
                v.optional(v.string(), 'free-shipping'),
                v.description(
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                ),
              ),
              utmCampaign: v.pipe(
                v.optional(v.string(), 'Black friday'),
                v.description('UTM campaign'),
              ),
              utmMedium: v.pipe(v.optional(v.string(), 'CPC'), v.description('UTM medium.')),
              utmSource: v.pipe(v.optional(v.string(), 'Facebook'), v.description('UTM source.')),
              utmiCampaign: v.pipe(
                v.optional(v.string(), 'utmi_campaign-example'),
                v.description('utmi_campaign (internal utm).'),
              ),
              utmiPage: v.pipe(
                v.optional(v.string(), 'utmi_page-example'),
                v.description('utmi_page (internal utm).'),
              ),
              utmiPart: v.pipe(
                v.optional(v.string(), 'utmi_part-example'),
                v.description('utmi_part (internal utm).'),
              ),
            }),
            v.description(
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
            ),
          ),
        ),
        postalCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Postal code.'),
            v.metadata({ examples: ['12345-000'] }),
          ),
        ),
        selectedSla: v.optional(
          v.pipe(
            v.string(),
            v.description('SLA selected by the customer.'),
            v.metadata({ examples: ['Normal'] }),
          ),
        ),
        storeId: v.optional(v.pipe(v.nullable(v.string()), v.description('ID of the store.'))),
      }),
      v.check((input) => ['id', 'quantity', 'seller'].every((key) => key in input)),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
