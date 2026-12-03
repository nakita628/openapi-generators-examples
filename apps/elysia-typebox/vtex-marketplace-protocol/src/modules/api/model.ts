import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  fulfillmentSimulationExternalMarketplaceQuery: t.Object({
    affiliateId: t.Optional(t.String({ default: 'MNF' })),
    sc: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  fulfillmentSimulationExternalMarketplaceHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  fulfillmentSimulationExternalMarketplaceBody: t.Object({
    clientProfileData: t.Optional(
      t.Object(
        {
          corporateDocument: t.Optional(
            t.Union([
              t.String({ description: 'Corporate document, if the customer is a legal entity.' }),
              t.Null(),
            ]),
          ),
          corporateName: t.Optional(
            t.Union([
              t.String({ description: 'Company name, if the customer is a legal entity.' }),
              t.Null(),
            ]),
          ),
          corporatePhone: t.Optional(
            t.Union([
              t.String({
                description: 'Corporate phone number, if the customer is a legal entity.',
              }),
              t.Null(),
            ]),
          ),
          customerClass: t.Optional(
            t.Union([t.String({ description: 'Customer class.' }), t.Null()]),
          ),
          document: t.Optional(
            t.String({ example: '12345678900', description: 'Document informed by the customer.' }),
          ),
          documentType: t.Optional(
            t.String({
              example: 'cpf',
              description: 'Type of the document informed by the customer.',
            }),
          ),
          email: t.Optional(
            t.String({ example: 'clark.kent@example.com', description: 'Email address.' }),
          ),
          firstName: t.Optional(t.String({ example: 'Clark', description: 'First name.' })),
          isCorporate: t.Optional(
            t.Boolean({ description: 'Indicates whether the customer is a legal entity.' }),
          ),
          lastName: t.Optional(t.String({ example: 'Kent', description: 'Last name.' })),
          phone: t.Optional(t.String({ example: '+552199999999', description: 'Phone number.' })),
          profileCompleteOnLoading: t.Optional(
            t.Boolean({ description: 'Indicates whether profile is complete on loading.' }),
          ),
          profileErrorOnLoading: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates whether profile presents error on loading.' }),
              t.Null(),
            ]),
          ),
          stateInscription: t.Optional(
            t.Union([
              t.String({ description: 'State inscription, if the customer is a legal entity.' }),
              t.Null(),
            ]),
          ),
          tradeName: t.Optional(
            t.Union([
              t.String({ description: 'Trade name, if the customer is a legal entity.' }),
              t.Null(),
            ]),
          ),
        },
        { description: "Customer's profile information." },
      ),
    ),
    country: t.Optional(
      t.String({
        example: 'BRA',
        description:
          'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
      }),
    ),
    geoCoordinates: t.Optional(
      t.Array(t.Number({ example: -47.924747467041016 }), {
        description:
          'Array containing two floats with geocoordinates, first longitude, then latitude.',
        default: [-47.924747467041016, -15.832582473754883],
      }),
    ),
    isCheckedIn: t.Optional(
      t.Boolean({ description: 'Indicates whether order is checked in.', default: false }),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '1', description: 'The SKU ID.' })),
          quantity: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              example: 1,
              description:
                'The quantity of items of this specific SKU in the cart to be simulated.',
            }),
          ),
          seller: t.Optional(
            t.String({
              example: '1',
              description:
                'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
            }),
          ),
        }),
        {
          description:
            'Array containing information about the SKUs inside the cart to be simulated.',
        },
      ),
    ),
    marketingData: t.Optional(
      t.Object(
        {
          coupon: t.Optional(
            t.String({
              description:
                'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              default: 'free-shipping',
            }),
          ),
          utmCampaign: t.Optional(
            t.String({ description: 'UTM campaign', default: 'Black friday' }),
          ),
          utmMedium: t.Optional(t.String({ description: 'UTM medium.', default: 'CPC' })),
          utmSource: t.Optional(t.String({ description: 'UTM source.', default: 'Facebook' })),
          utmiCampaign: t.Optional(
            t.String({
              description: 'utmi_campaign (internal utm).',
              default: 'utmi_campaign-example',
            }),
          ),
          utmiPage: t.Optional(
            t.String({ description: 'utmi_page (internal utm).', default: 'utmi_page-example' }),
          ),
          utmiPart: t.Optional(
            t.String({ description: 'utmi_part (internal utm).', default: 'utmi_part-example' }),
          ),
        },
        {
          description:
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        },
      ),
    ),
    postalCode: t.Optional(t.String({ example: '12345-000', description: 'Postal code.' })),
    selectedSla: t.Optional(
      t.String({ example: 'Normal', description: 'SLA selected by the customer.' }),
    ),
    storeId: t.Optional(t.Union([t.String({ description: 'ID of the store.' }), t.Null()])),
  }),
  fulfillmentSimulationExternalMarketplaceResponse200: t.Object({
    country: t.Optional(
      t.String({ description: 'Three letter ISO code of the country of the shipping address.' }),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          availability: t.Optional(t.String({ description: 'Availability.' })),
          id: t.Optional(t.String({ description: 'ID of the item.' })),
          listPrice: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'List price in cents.' }),
          ),
          measurementUnit: t.Optional(t.String({ description: 'Measurement unit.' })),
          offerings: t.Optional(
            t.Array(t.Unknown(), { description: 'Array containing offering information.' }),
          ),
          parentAssemblyBinding: t.Optional(
            t.Union([t.String({ description: 'Parent assembly binding.' }), t.Null()]),
          ),
          parentItemIndex: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'Parent item index.' }),
              t.Null(),
            ]),
          ),
          price: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
          ),
          priceDefinition: t.Optional(
            t.Object(
              {
                calculatedSellingPrice: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: "Item's calculated unitary selling price in cents.",
                  }),
                ),
                sellingPrices: t.Optional(
                  t.Array(
                    t.Object({
                      quantity: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Rounding quantity, meaning how many items are rounded to this value.',
                        }),
                      ),
                      value: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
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
                total: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Total value for all units of the item in cents.',
                  }),
                ),
              },
              { description: 'Price information for all units of a specific item.' },
            ),
          ),
          priceTags: t.Optional(
            t.Array(
              t.Object({
                identifier: t.Optional(t.String({ description: 'Price tag identifier.' })),
                isPercentual: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether price tag value is applied through a percentage.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Price tag name.' })),
                owner: t.Optional(
                  t.String({ description: 'Identification of the responsible for the price tag.' }),
                ),
                rawValue: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Price tag raw value.' }),
                ),
                value: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Price tag value.' }),
                ),
              }),
              {
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              },
            ),
          ),
          priceValidUntil: t.Optional(t.String({ description: 'Price expiration date and time.' })),
          quantity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The quantity of the item the cart.',
            }),
          ),
          requestIndex: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Request index information.' }),
          ),
          rewardValue: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Reward value in cents.' }),
          ),
          seller: t.Optional(t.String({ description: 'The seller responsible for the SKU.' })),
          sellerChain: t.Optional(
            t.Array(t.String({ description: 'Seller.' }), {
              description:
                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            }),
          ),
          sellingPrice: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
            }),
          ),
          tax: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Tax value in cents.' }),
          ),
          unitMultiplier: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Unit multiplier.' }),
          ),
        }),
        { description: 'Information on each item in the cart.' },
      ),
    ),
    logisticsInfo: t.Optional(
      t.Array(
        t.Object({
          addressId: t.Optional(t.Union([t.String({ description: 'Address ID.' }), t.Null()])),
          deliveryChannels: t.Optional(
            t.Array(
              t.Object({ id: t.Optional(t.String({ description: 'Delivery channel ID.' })) }),
              { description: 'List of available delivery channels.' },
            ),
          ),
          itemIndex: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Index of item in items array.' }),
          ),
          itemMetadata: t.Optional(
            t.Object(
              {
                items: t.Optional(
                  t.Array(
                    t.Object({
                      assemblyOptions: t.Optional(
                        t.Array(t.Unknown(), { description: 'Assembly options information.' }),
                      ),
                      id: t.Optional(t.String({ description: 'Item ID.' })),
                      seller: t.Optional(t.String({ description: 'Seller.' })),
                    }),
                    {
                      description: 'List of objects containing metadata on each item in the order.',
                    },
                  ),
                ),
              },
              { description: 'Item metadata.' },
            ),
          ),
          messages: t.Optional(
            t.Array(t.Unknown(), {
              description:
                'Array containing an object for each message generated by our servers while processing the request.',
            }),
          ),
          pickupPoints: t.Optional(
            t.Array(t.Unknown(), { description: 'Array containing pickup points information.' }),
          ),
          purchaseConditions: t.Optional(
            t.Object(
              {
                itemPurchaseConditions: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.Optional(t.String({ description: 'Item ID.' })),
                      listPrice: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'List price in cents.',
                        }),
                      ),
                      price: t.Optional(
                        t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
                      ),
                      seller: t.Optional(t.String({ description: 'Seller.' })),
                      sellerChain: t.Optional(
                        t.Array(t.Unknown(), {
                          description:
                            'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                        }),
                      ),
                      slas: t.Optional(
                        t.Array(
                          t.Object({
                            availableDeliveryWindows: t.Optional(
                              t.Object(
                                {
                                  endDateUtc: t.Optional(
                                    t.String({
                                      description: 'Delivery window ending day and time in UTC.',
                                    }),
                                  ),
                                  lisPrice: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description: 'Delivery window list price.',
                                    }),
                                  ),
                                  price: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description: 'Delivery window price.',
                                    }),
                                  ),
                                  startDateUtc: t.Optional(
                                    t.String({
                                      description: 'Delivery window starting day and time in UTC.',
                                    }),
                                  ),
                                  tax: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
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
                            deliveryChannel: t.Optional(
                              t.String({ description: 'Delivery channel.' }),
                            ),
                            deliveryIds: t.Optional(
                              t.Array(
                                t.Object({
                                  courierId: t.Optional(t.String({ description: 'Courier ID.' })),
                                  courierName: t.Optional(
                                    t.String({ description: 'Courier name.' }),
                                  ),
                                  dockId: t.Optional(t.String({ description: 'Warehouse ID.' })),
                                  quantity: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description: 'Quantity.',
                                    }),
                                  ),
                                  warehouseId: t.Optional(
                                    t.String({ description: 'Warehouse ID.' }),
                                  ),
                                }),
                                { description: 'Information on each delivery ID.' },
                              ),
                            ),
                            deliveryWindow: t.Optional(
                              t.Object(
                                {
                                  endDateUtc: t.Optional(
                                    t.String({
                                      description: 'Delivery window ending day and time in UTC.',
                                    }),
                                  ),
                                  lisPrice: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description: 'Delivery window list price.',
                                    }),
                                  ),
                                  price: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description: 'Delivery window price.',
                                    }),
                                  ),
                                  startDateUtc: t.Optional(
                                    t.String({
                                      description: 'Delivery window starting day and time in UTC.',
                                    }),
                                  ),
                                  tax: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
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
                            id: t.Optional(t.String({ description: 'SLA ID.' })),
                            listPrice: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'List price in cents.',
                              }),
                            ),
                            lockTTL: t.Optional(
                              t.String({ description: 'Estimate date of delivery.' }),
                            ),
                            name: t.Optional(t.String({ description: 'SLA name.' })),
                            pickupDistance: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'Pickup point distance.',
                              }),
                            ),
                            pickupPointId: t.Optional(
                              t.Union([t.String({ description: 'Pickup point ID.' }), t.Null()]),
                            ),
                            pickupStoreInfo: t.Optional(
                              t.Object(
                                {
                                  additionalInfo: t.Optional(
                                    t.Union([
                                      t.String({ description: 'Additional information.' }),
                                      t.Null(),
                                    ]),
                                  ),
                                  address: t.Optional(
                                    t.Union([
                                      t.Object({}, { description: 'Address information.' }),
                                      t.Null(),
                                    ]),
                                  ),
                                  dockId: t.Optional(
                                    t.Union([
                                      t.String({ description: 'Corresponding dock ID.' }),
                                      t.Null(),
                                    ]),
                                  ),
                                  friendlyName: t.Optional(
                                    t.Union([
                                      t.String({ description: 'Friendly name.' }),
                                      t.Null(),
                                    ]),
                                  ),
                                  isPickupStore: t.Optional(
                                    t.Boolean({
                                      description: 'Indicates whether it is the pickup store.',
                                    }),
                                  ),
                                },
                                { description: 'Information on the pickup store.' },
                              ),
                            ),
                            polygonName: t.Optional(
                              t.Union([t.String({ description: 'Polygon name.' }), t.Null()]),
                            ),
                            price: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'Price in cents.',
                              }),
                            ),
                            shippingEstimate: t.Optional(
                              t.String({
                                description:
                                  'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                              }),
                            ),
                            shippingEstimateDate: t.Optional(
                              t.Union([
                                t.String({ description: 'Shipping estimate date.' }),
                                t.Null(),
                              ]),
                            ),
                            tax: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'Tax in cents.',
                              }),
                            ),
                            transitTime: t.Optional(
                              t.String({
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
          quantity: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Quantity.' })),
          selectedDeliveryChannel: t.Optional(
            t.Union([
              t.String({
                description:
                  'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
              }),
              t.Null(),
            ]),
          ),
          selectedSla: t.Optional(
            t.Union([
              t.String({ description: 'Selected SLA. For example, `"normal"` or `"express"`.' }),
              t.Null(),
            ]),
          ),
          shipsTo: t.Optional(
            t.Array(t.Unknown(), {
              description: 'List of countries that the item may be shipped to.',
            }),
          ),
          slas: t.Optional(
            t.Array(
              t.Object({
                availableDeliveryWindows: t.Optional(
                  t.Object(
                    {
                      endDateUtc: t.Optional(
                        t.String({ description: 'Delivery window ending day and time in UTC.' }),
                      ),
                      lisPrice: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Delivery window list price.',
                        }),
                      ),
                      price: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Delivery window price.',
                        }),
                      ),
                      startDateUtc: t.Optional(
                        t.String({ description: 'Delivery window starting day and time in UTC.' }),
                      ),
                      tax: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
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
                deliveryChannel: t.Optional(t.String({ description: 'Delivery channel.' })),
                deliveryIds: t.Optional(
                  t.Array(
                    t.Object({
                      courierId: t.Optional(t.String({ description: 'Courier ID.' })),
                      courierName: t.Optional(t.String({ description: 'Courier name.' })),
                      dockId: t.Optional(t.String({ description: 'Warehouse ID.' })),
                      quantity: t.Optional(
                        t.Integer({ maximum: 9007199254740991, description: 'Quantity.' }),
                      ),
                      warehouseId: t.Optional(t.String({ description: 'Warehouse ID.' })),
                    }),
                    { description: 'Information on each delivery ID.' },
                  ),
                ),
                deliveryWindow: t.Optional(
                  t.Object(
                    {
                      endDateUtc: t.Optional(
                        t.String({ description: 'Delivery window ending day and time in UTC.' }),
                      ),
                      lisPrice: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Delivery window list price.',
                        }),
                      ),
                      price: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Delivery window price.',
                        }),
                      ),
                      startDateUtc: t.Optional(
                        t.String({ description: 'Delivery window starting day and time in UTC.' }),
                      ),
                      tax: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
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
                id: t.Optional(t.String({ description: 'SLA ID.' })),
                listPrice: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'List price in cents.' }),
                ),
                lockTTL: t.Optional(t.String({ description: 'Estimate date of delivery.' })),
                name: t.Optional(t.String({ description: 'SLA name.' })),
                pickupDistance: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Pickup point distance.' }),
                ),
                pickupPointId: t.Optional(
                  t.Union([t.String({ description: 'Pickup point ID.' }), t.Null()]),
                ),
                pickupStoreInfo: t.Optional(
                  t.Object(
                    {
                      additionalInfo: t.Optional(
                        t.Union([t.String({ description: 'Additional information.' }), t.Null()]),
                      ),
                      address: t.Optional(
                        t.Union([t.Object({}, { description: 'Address information.' }), t.Null()]),
                      ),
                      dockId: t.Optional(
                        t.Union([t.String({ description: 'Corresponding dock ID.' }), t.Null()]),
                      ),
                      friendlyName: t.Optional(
                        t.Union([t.String({ description: 'Friendly name.' }), t.Null()]),
                      ),
                      isPickupStore: t.Optional(
                        t.Boolean({ description: 'Indicates whether it is the pickup store.' }),
                      ),
                    },
                    { description: 'Information on the pickup store.' },
                  ),
                ),
                polygonName: t.Optional(
                  t.Union([t.String({ description: 'Polygon name.' }), t.Null()]),
                ),
                price: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
                ),
                shippingEstimate: t.Optional(
                  t.String({
                    description:
                      'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                  }),
                ),
                shippingEstimateDate: t.Optional(
                  t.Union([t.String({ description: 'Shipping estimate date.' }), t.Null()]),
                ),
                tax: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Tax in cents.' }),
                ),
                transitTime: t.Optional(
                  t.String({
                    description:
                      'Transit time. For instance, "three business days" is represented as `3bd`.',
                  }),
                ),
              }),
              { description: 'Information on available SLAs.' },
            ),
          ),
          subscriptionData: t.Optional(
            t.Union([t.Object({}, { description: 'Subscription information.' }), t.Null()]),
          ),
          totals: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ description: 'Total ID.' })),
                name: t.Optional(t.String({ description: 'Total name.' })),
                value: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Total value.' }),
                ),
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
    marketingData: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          },
        ),
        t.Null(),
      ]),
    ),
    paymentData: t.Optional(
      t.Object(
        {
          availableAccounts: t.Optional(
            t.Array(t.Unknown(), { description: 'Available accounts.' }),
          ),
          availableAssociations: t.Optional(
            t.Object({}, { description: 'Available associations.' }),
          ),
          availableTokens: t.Optional(t.Array(t.Unknown(), { description: 'Available tokens.' })),
          giftCardMessages: t.Optional(
            t.Array(t.Unknown(), { description: 'Array of gift card messages.' }),
          ),
          giftCards: t.Optional(
            t.Array(t.Unknown(), {
              description: 'Gift card information, if it applies to the order.',
            }),
          ),
          installmentOptions: t.Optional(
            t.Array(t.Unknown(), { description: 'Installment options information.' }),
          ),
          paymentSystems: t.Optional(
            t.Array(
              t.Object({
                availablePayments: t.Optional(
                  t.Union([t.String({ description: 'Availability of payment.' }), t.Null()]),
                ),
                description: t.Optional(t.String({ description: 'Description.' })),
                displayDocument: t.Optional(
                  t.Boolean({ description: 'Indicates whether a document is shown.' }),
                ),
                dueDate: t.Optional(t.String({ description: 'Payment due date.' })),
                groupName: t.Optional(t.String({ description: 'Payment group name.' })),
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Payment system ID.' }),
                ),
                isCustom: t.Optional(t.Boolean({ description: 'Indicates whether it is custom.' })),
                name: t.Optional(t.String({ description: 'Payment system name.' })),
                requiresAuthentication: t.Optional(
                  t.Boolean({ description: 'Indicates whether a authentication is required.' }),
                ),
                requiresDocument: t.Optional(
                  t.Boolean({ description: 'Indicates whether a document is required.' }),
                ),
                stringId: t.Optional(t.String({ description: 'String ID.' })),
                template: t.Optional(t.String({ description: 'Template.' })),
                validator: t.Optional(
                  t.Union([t.Object({}, { description: 'Payment system validator.' }), t.Null()]),
                ),
              }),
              { description: 'Information on payment systems.' },
            ),
          ),
          payments: t.Optional(
            t.Array(t.Unknown(), { description: 'Information on each payment.' }),
          ),
        },
        { description: 'Payment data information.' },
      ),
    ),
    postalCode: t.Optional(t.Union([t.String({ description: 'Postal Code.' }), t.Null()])),
    ratesAndBenefitsData: t.Optional(
      t.Object(
        {
          rateAndBenefitsIdentifiers: t.Optional(
            t.Array(t.Unknown(), { description: 'List with rates and benefits identifiers.' }),
          ),
          teaser: t.Optional(
            t.Array(t.Unknown(), { description: 'List with rates and benefits teasers.' }),
          ),
        },
        { description: 'Information on rates and benefits that apply to the order.' },
      ),
    ),
    selectableGifts: t.Optional(
      t.Array(t.Unknown(), {
        description: 'Array containing the data of the item selected as a gift.',
      }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
