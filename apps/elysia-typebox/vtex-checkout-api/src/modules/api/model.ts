import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  ProcessOrderParams: t.Object({ orderGroup: t.String({ default: '123456789' }) }),
  ProcessOrderHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
    cookie: t.String({
      default:
        'Vtex_CHKO_Auth=0e/RpYIEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=; CheckoutDataAccess=0e/PoiTEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=',
    }),
  }),
  ProcessOrderResponse500: t.Object({
    error: t.Optional(
      t.Object(
        {
          code: t.Optional(t.String({ description: 'Error code.' })),
          exception: t.Optional(t.Union([t.String({ description: 'Error exception.' }), t.Null()])),
          message: t.Optional(t.String({ description: 'Error message.' })),
        },
        { description: 'Information on the error.' },
      ),
    ),
    operationId: t.Optional(t.String({ description: 'Operation ID.' })),
  }),
  CreateANewCartQuery: t.Object({ forceNewCart: t.Optional(t.Boolean({ default: true })) }),
  CreateANewCartHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetCartInformationByIdParams: t.Object({
    orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }),
  }),
  GetCartInformationByIdQuery: t.Object({
    refreshOutdatedData: t.Optional(t.Boolean({ default: true })),
  }),
  GetCartInformationByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AddClientPreferencesParams: t.Object({ orderFormId: t.String() }),
  AddClientPreferencesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AddClientPreferencesBody: t.Object({
    locale: t.Optional(
      t.String({
        description: 'Locale chosen by the shopper. Determines website language.',
        default: 'EN',
      }),
    ),
    optinNewsLetter: t.Optional(
      t.Boolean({
        description: "Indicates whether the shopper opted in to receive the store's news letter.",
        default: false,
      }),
    ),
  }),
  AddClientPreferencesResponse200: t.Unknown(),
  AddClientProfileParams: t.Object({ orderFormId: t.String() }),
  AddClientProfileHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AddClientProfileBody: t.Object(
    {
      corporateDocument: t.Optional(
        t.String({
          description: 'Corporate document, if the customer is a legal entity.',
          default: '12345678000100',
        }),
      ),
      corporateName: t.Optional(
        t.String({
          description: 'Company name, if the customer is a legal entity.',
          default: 'company-name',
        }),
      ),
      corporatePhone: t.Optional(
        t.String({
          description: 'Corporate phone number, if the customer is a legal entity.',
          default: '+551100988887777',
        }),
      ),
      document: t.String({
        description: 'Document number informed by the customer.',
        default: '123456789',
      }),
      documentType: t.String({
        description: 'Type of the document informed by the customer.',
        default: 'cpf',
      }),
      email: t.String({
        description: "Customer's email address.",
        default: 'customer@examplemail.com',
      }),
      firstName: t.String({ description: "Customer's first name.", default: 'first-name' }),
      isCorporate: t.Optional(
        t.Boolean({ description: '`true` if the customer is a legal entity.', default: false }),
      ),
      lastName: t.String({ description: "Customer's last name.", default: 'last-name' }),
      phone: t.Optional(
        t.String({ description: "Customer's phone number.", default: '+55110988887777' }),
      ),
      stateInscription: t.Optional(
        t.String({
          description: 'State inscription, if the customer is a legal entity.',
          default: '12345678',
        }),
      ),
      tradeName: t.Optional(
        t.String({
          description: 'Trade name, if the customer is a legal entity.',
          default: 'trade-name',
        }),
      ),
    },
    { description: "Customer's profile information." },
  ),
  AddMarketingDataParams: t.Object({ orderFormId: t.String() }),
  AddMarketingDataHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AddMarketingDataBody: t.Object({
    coupon: t.Optional(
      t.String({
        description:
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        default: 'free-shipping',
      }),
    ),
    marketingTags: t.Optional(
      t.Array(t.String(), { description: 'Marketing tags.', default: ['tag1', 'tag2'] }),
    ),
    utmCampaign: t.Optional(t.String({ description: 'UTM campaign', default: 'Black friday' })),
    utmMedium: t.Optional(t.String({ description: 'UTM medium.', default: 'CPC' })),
    utmSource: t.Optional(t.String({ description: 'UTM source.', default: 'Facebook' })),
    utmiCampaign: t.Optional(
      t.String({ description: 'utmi_campaign (internal utm)', default: 'utmi_campaign-exmaple' }),
    ),
    utmiPage: t.Optional(
      t.String({ description: 'utmi_page (internal utm)', default: 'utmi_page-example' }),
    ),
    utmiPart: t.Optional(
      t.String({ description: 'utmi_part (internal utm)', default: 'utmi_part-exmaple' }),
    ),
  }),
  AddMerchantContextDataParams: t.Object({ orderFormId: t.String() }),
  AddMerchantContextDataHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AddMerchantContextDataBody: t.Object({
    salesAssociateData: t.Object(
      {
        salesAssociateId: t.Optional(
          t.String({
            description:
              'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
            default: 'seller123',
          }),
        ),
      },
      { description: 'Sales Associate information.' },
    ),
  }),
  AddMerchantContextDataResponse200: t.Object({
    salesAssociateId: t.Optional(
      t.String({ description: 'Sales Associate (Seller) identification code.' }),
    ),
  }),
  AddPaymentDataParams: t.Object({ orderFormId: t.String() }),
  AddPaymentDataHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AddPaymentDataBody: t.Object({
    payments: t.Optional(
      t.Array(
        t.Object({
          group: t.Optional(
            t.String({ description: 'Payment system group.', default: 'bankInvoicePaymentGroup' }),
          ),
          hasDefaultBillingAddress: t.Optional(
            t.Boolean({
              description:
                'Indicates whether billing address for this payment is the default address.',
              default: false,
            }),
          ),
          installments: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Selected number of installments.',
              default: 1,
            }),
          ),
          installmentsInterestRate: t.Optional(
            t.Number({ description: "Installments' interest rate.", default: 0 }),
          ),
          installmentsValue: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Value of the installments.',
              default: 1,
            }),
          ),
          paymentSystem: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Payment system ID.', default: 1 }),
          ),
          paymentSystemName: t.Optional(
            t.String({ description: 'Payment system name.', default: 'Boleto Bancário' }),
          ),
          referenceValue: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Reference value used to calculate total order value with interest.',
              default: 100,
            }),
          ),
          value: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Total value assigned to this payment.',
              default: 100,
            }),
          ),
        }),
        { description: 'Array with information on each payment chosen by the shopper.' },
      ),
    ),
  }),
  AddShippingAddressParams: t.Object({ orderFormId: t.String() }),
  AddShippingAddressHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AddShippingAddressBody: t.Object({
    clearAddressIfPostalCodeNotFound: t.Optional(
      t.Boolean({
        example: false,
        description:
          'This field should be sent as `false` to prevent the address information from being filled in automatically based on the `postalCode` information.',
      }),
    ),
    logisticsInfo: t.Optional(
      t.Array(
        t.Object({
          itemIndex: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Index of item in items array',
              default: 0,
            }),
          ),
          selectedDeliveryChannel: t.Optional(
            t.String({
              description:
                'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
              default: 'delivery',
            }),
          ),
          selectedSla: t.Optional(
            t.String({
              description: 'Selected SLA. For example, `"normal"` or `"express"`.',
              default: 'normal',
            }),
          ),
        }),
        {
          description:
            'Array with logistics information on each item of the `items` array in the `orderForm`.',
        },
      ),
    ),
    selectedAddresses: t.Optional(
      t.Array(
        t.Object({
          addressType: t.Optional(
            t.String({
              example: 'residential',
              description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
            }),
          ),
          city: t.Optional(
            t.String({ example: 'Rio de Janeiro', description: 'City of the shipping address.' }),
          ),
          complement: t.Optional(
            t.String({
              example: '3rd floor',
              description: 'Complement to the shipping address in case it applies.',
            }),
          ),
          country: t.Optional(
            t.String({
              example: 'BRA',
              description: 'Three letter ISO code of the country of the shipping address.',
            }),
          ),
          geoCoordinates: t.Optional(
            t.Array(t.Number({ example: -47.924747467041016 }), {
              description:
                'Array containing two floats with geocoordinates, first longitude, then latitude.',
              default: [-47.924747467041016, -15.832582473754883],
            }),
          ),
          neighborhood: t.Optional(
            t.String({ example: 'Botafogo', description: 'Neighborhood of the shipping address.' }),
          ),
          number: t.Optional(
            t.String({
              example: '300',
              description: 'Number of the building, house or apartment in the shipping address.',
            }),
          ),
          postalCode: t.Optional(t.String({ example: '12345-000', description: 'Postal Code.' })),
          receiverName: t.Optional(
            t.String({
              example: 'receiver-name',
              description: 'Name of the person who is going to receive the order.',
            }),
          ),
          reference: t.Optional(
            t.String({
              example: 'Grey building',
              description:
                'Complement that might help locate the shipping address more precisely in case of delivery.',
            }),
          ),
          state: t.Optional(
            t.String({ example: 'RJ', description: 'State of the shipping address.' }),
          ),
          street: t.Optional(
            t.String({
              example: 'Praia de Botafogo',
              description: 'Street of the shipping address.',
            }),
          ),
        }),
        { description: 'List of objects with addresses information.' },
      ),
    ),
  }),
  AddCouponsParams: t.Object({
    orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }),
  }),
  AddCouponsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AddCouponsBody: t.Object({
    text: t.Optional(
      t.String({
        description:
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        default: 'freeshipping',
      }),
    ),
  }),
  AddCouponsResponse200: t.Object({
    allowManualPrice: t.Optional(
      t.Boolean({ description: 'Permission to modify item price manually.' }),
    ),
    availableAccounts: t.Optional(t.Array(t.String(), { description: 'Available accounts.' })),
    availableAddresses: t.Optional(
      t.Array(
        t.Object({
          addressId: t.Optional(t.String({ description: 'Address ID.' })),
          addressType: t.Optional(t.String({ description: 'Address type.' })),
          city: t.Optional(t.String({ description: 'City of the address.' })),
          complement: t.Optional(
            t.Union([t.String({ description: 'Complement to the address.' }), t.Null()]),
          ),
          country: t.Optional(
            t.String({ description: 'Country of the address. ISO three-letter code.' }),
          ),
          geoCoordinates: t.Optional(
            t.Array(t.Number(), {
              description:
                'Array containing two floats with geocoordinates, first longitude, then latitude.',
            }),
          ),
          isDisposable: t.Optional(
            t.Boolean({ description: 'Indicates whether address is disposable.' }),
          ),
          neighborhood: t.Optional(t.String({ description: 'Neighborhood of the address.' })),
          number: t.Optional(t.String({ description: 'Number of the address.' })),
          receiverName: t.Optional(t.String({ description: 'Name of the receiver.' })),
          reference: t.Optional(
            t.Union([
              t.String({ description: 'Reference that may help in the location of the address.' }),
              t.Null(),
            ]),
          ),
          state: t.Optional(t.String({ description: 'State of the address.' })),
          street: t.Optional(t.String({ description: 'Street of the address.' })),
        }),
        { description: 'Information on each available address.' },
      ),
    ),
    canEditData: t.Optional(t.Boolean({ description: 'Data can be edited.' })),
    clientPreferencesData: t.Optional(
      t.Object(
        {
          locale: t.Optional(
            t.String({ description: "Client's locale. Examples: `pt-BR` and `en-US`." }),
          ),
          optinNewsLetter: t.Optional(
            t.Boolean({
              description: '`true` if the client opted to receive newsletter from the store.',
            }),
          ),
        },
        { description: 'Object containing preferences from the client who placed the order.' },
      ),
    ),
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
          document: t.Optional(t.String({ description: 'Document informed by the customer.' })),
          documentType: t.Optional(
            t.String({ description: 'Type of the document informed by the customer.' }),
          ),
          email: t.Optional(t.String({ description: 'Email address.' })),
          firstName: t.Optional(t.String({ description: 'First name.' })),
          isCorporate: t.Optional(
            t.Boolean({ description: 'Indicates whether the customer is a legal entity.' }),
          ),
          lastName: t.Optional(t.String({ description: 'Last name.' })),
          phone: t.Optional(t.String({ description: 'Phone number.' })),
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
    commercialConditionData: t.Optional(
      t.Union([
        t.Object({}, { description: 'Object containing commercial condition information.' }),
        t.Null(),
      ]),
    ),
    customData: t.Optional(
      t.Union([t.Object({}, { description: 'Customer additional information.' }), t.Null()]),
    ),
    giftRegistryData: t.Optional(
      t.Union([t.Object({}, { description: 'Gift registry list information.' }), t.Null()]),
    ),
    hooksData: t.Optional(t.Union([t.Object({}, { description: 'Hooks information.' }), t.Null()])),
    ignoreProfileData: t.Optional(t.Boolean({ description: 'Ignore customer profile data.' })),
    invoiceData: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: "Object containing information pertinent to the order's invoice." },
        ),
        t.Null(),
      ]),
    ),
    isCheckedIn: t.Optional(t.Boolean({ description: 'Indicates whether order is checked in.' })),
    itemMetadata: t.Optional(
      t.Object(
        {
          items: t.Optional(
            t.Array(
              t.Object({
                detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
                ean: t.Optional(
                  t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
                ),
                id: t.Optional(t.String({ description: 'Item ID.' })),
                imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
                name: t.Optional(t.String({ description: 'Product name.' })),
                productId: t.Optional(t.String({ description: 'Product ID.' })),
                refId: t.Optional(t.String({ description: 'Ref ID.' })),
                seller: t.Optional(t.String({ description: 'Seller.' })),
                skuName: t.Optional(t.String({ description: 'SKU name.' })),
              }),
              { description: 'List of objects containing metadata on each item in the order.' },
            ),
          ),
        },
        { description: 'Item metadata.' },
      ),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          additionalInfo: t.Optional(
            t.Object(
              {
                brandId: t.Optional(t.String({ description: 'Brand ID.' })),
                brandName: t.Optional(t.String({ description: 'Brand name.' })),
                dimension: t.Optional(t.Union([t.String({ description: 'Dimension.' }), t.Null()])),
                offeringInfo: t.Optional(
                  t.Union([t.String({ description: 'Offering information.' }), t.Null()]),
                ),
                offeringType: t.Optional(
                  t.Union([t.String({ description: 'Offering type.' }), t.Null()]),
                ),
                offeringTypeId: t.Optional(
                  t.Union([t.String({ description: 'Offering type ID.' }), t.Null()]),
                ),
              },
              { description: 'Additional information.' },
            ),
          ),
          attachments: t.Optional(
            t.Array(t.String(), { description: 'Array containing information on attachments.' }),
          ),
          availability: t.Optional(t.String({ description: 'Availability' })),
          bundleItems: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Service identifier.' }),
                ),
                name: t.Optional(t.String({ description: 'Service name.' })),
                price: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Service price in cents.' }),
                ),
                type: t.Optional(t.String({ description: 'Service type.' })),
              }),
              {
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              },
            ),
          ),
          detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
          ean: t.Optional(
            t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
          ),
          id: t.Optional(t.String({ description: 'ID of the item.' })),
          imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
          isGift: t.Optional(t.Boolean({ description: 'Indicates whether item is a gift.' })),
          listPrice: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'List price in cents.' }),
          ),
          manualPrice: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'Manual price in cents.' }),
              t.Null(),
            ]),
          ),
          manualPriceAppliedBy: t.Optional(
            t.Union([
              t.String({ description: 'User that applied the manual price, if that is the case.' }),
              t.Null(),
            ]),
          ),
          manufacturerCode: t.Optional(
            t.Union([t.String({ description: 'Manufacturer code.' }), t.Null()]),
          ),
          measurementUnit: t.Optional(t.String({ description: 'Measurement unit' })),
          modalType: t.Optional(t.Union([t.String({ description: 'Modal type.' }), t.Null()])),
          name: t.Optional(t.String({ description: 'Product name.' })),
          parentAssemblyBinding: t.Optional(
            t.Union([t.String({ description: 'Parent assembly binding.' }), t.Null()]),
          ),
          parentItemIndex: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'Parent item index.' }),
              t.Null(),
            ]),
          ),
          preSaleDate: t.Optional(t.Union([t.String({ description: 'Presale date.' }), t.Null()])),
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
          productCategories: t.Optional(
            t.Object(
              {
                '{ID}': t.Optional(
                  t.String({
                    description: 'Product category corresponding to the ID in the field key.',
                  }),
                ),
              },
              { description: 'Object, where each field is an ID from `productCategoryIds`.' },
            ),
          ),
          productCategoryIds: t.Optional(t.String({ description: 'Product category IDs.' })),
          productId: t.Optional(t.String({ description: 'Product ID.' })),
          productRefId: t.Optional(t.String({ description: 'Product Ref ID.' })),
          quantity: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Quantity.' })),
          refId: t.Optional(t.String({ description: 'Ref ID.' })),
          rewardValue: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Reward value in cents.' }),
          ),
          seller: t.Optional(t.String({ description: 'Seller.' })),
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
          skuName: t.Optional(t.String({ description: 'SKU name.' })),
          tax: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Tax value in cents.' }),
          ),
          uniqueId: t.Optional(t.String({ description: 'Unique ID.' })),
          unitMultiplier: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Unit multiplier' }),
          ),
        }),
        { description: 'Information on each item in the order.' },
      ),
    ),
    itemsOrdination: t.Optional(
      t.Object(
        {
          ascending: t.Optional(
            t.Boolean({ description: 'Indicates whether the ordering is ascending.' }),
          ),
          criteria: t.Optional(
            t.String({ description: 'Criteria adopted to order the items in the list.' }),
          ),
        },
        {
          description:
            'Object containing information about the ordering of items within the orderForm.',
        },
      ),
    ),
    loggedIn: t.Optional(
      t.Boolean({ description: 'Indicates whether the user is logged into the store.' }),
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
            t.Union([
              t.String({ description: 'UTM campaign.', default: 'Black friday' }),
              t.Null(),
            ]),
          ),
          utmMedium: t.Optional(
            t.Union([t.String({ description: 'UTM medium.', default: 'CPC' }), t.Null()]),
          ),
          utmSource: t.Optional(
            t.Union([t.String({ description: 'UTM source.', default: 'Facebook' }), t.Null()]),
          ),
          utmiCampaign: t.Optional(
            t.Union([
              t.String({
                description: 'utmi_campaign (internal utm).',
                default: 'utmi_campaign-exmaple',
              }),
              t.Null(),
            ]),
          ),
          utmiPage: t.Optional(
            t.Union([
              t.String({ description: 'utmi_page (internal utm).', default: 'utmi_page-example' }),
              t.Null(),
            ]),
          ),
          utmiPart: t.Optional(
            t.Union([
              t.String({ description: 'utmi_part (internal utm).', default: 'utmi_part-exmaple' }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'Object containIng promotion data such as coupon tracking information and internal or external UTMs.',
        },
      ),
    ),
    messages: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Array containing an object for each message generated by our servers while processing the request.',
      }),
    ),
    openTextField: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
          default: 'open-text-example',
        }),
        t.Null(),
      ]),
    ),
    orderFormId: t.Optional(
      t.String({ description: 'ID of the orderForm corresponding to a specific cart.' }),
    ),
    paymentData: t.Optional(
      t.Object(
        {
          giftCards: t.Optional(
            t.Array(
              t.Object({
                balance: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Gift card balance in cents.',
                  }),
                ),
                id: t.Optional(t.String({ description: 'Gift card ID.' })),
                inUse: t.Optional(
                  t.Boolean({ description: 'Indicates whether gift card is in use.' }),
                ),
                isSpecialCard: t.Optional(
                  t.Boolean({ description: 'Indicates whether gift card is special.' }),
                ),
                name: t.Optional(t.String({ description: 'Gift card name.' })),
                redemptionCode: t.Optional(t.String({ description: 'Gift card redemption code.' })),
                value: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Gift card value in cents.',
                  }),
                ),
              }),
              { description: 'Gift card information, if it applies to the order.' },
            ),
          ),
          transactions: t.Optional(
            t.Array(
              t.Object({
                isActive: t.Optional(
                  t.Boolean({ description: 'Indicates whether transaction is active.' }),
                ),
                merchantName: t.Optional(t.String({ description: 'Merchant name.' })),
                payments: t.Optional(
                  t.Array(
                    t.Object({
                      accountId: t.Optional(t.String({ description: 'Account ID.' })),
                      bin: t.Optional(t.String({ description: 'Bin.' })),
                      installments: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of installments.',
                        }),
                      ),
                      paymentSystem: t.Optional(t.String({ description: 'Payment system.' })),
                      referenceValue: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                        }),
                      ),
                      value: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Value including interest, in case it applies. Displayed in cents.',
                        }),
                      ),
                    }),
                    { description: 'Information on each payment.' },
                  ),
                ),
                sharedTransaction: t.Optional(
                  t.Boolean({ description: 'Indicates whather transaction is shared.' }),
                ),
                transactionId: t.Optional(t.String({ description: 'Transaction ID.' })),
              }),
              { description: 'Information on each transaction pertinent to the order.' },
            ),
          ),
        },
        { description: "Information on the order's payment." },
      ),
    ),
    profileProvider: t.Optional(t.String({ description: 'Profile provider.' })),
    ratesAndBenefitsData: t.Optional(
      t.Object(
        {
          rateAndBenefitsIdentifiers: t.Optional(
            t.Array(t.String(), { description: 'List with rates and benefits identifiers.' }),
          ),
          teaser: t.Optional(
            t.Array(t.String(), { description: 'List with rates and benefits teasers.' }),
          ),
        },
        { description: 'Information on rates and benefits that apply to the order.' },
      ),
    ),
    salesChannel: t.Optional(
      t.String({
        description: 'Attribute created by the seller, in their VTEX store configuration.',
      }),
    ),
    selectableGifts: t.Optional(
      t.Array(t.Unknown(), {
        description: 'Array containing the data of the item selected as a gift.',
      }),
    ),
    sellers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Seller ID.' })),
          logo: t.Optional(t.Union([t.String({ description: 'Seller logo.' }), t.Null()])),
          name: t.Optional(t.String({ description: 'Seller name.' })),
        }),
        { description: 'Information on each seller.' },
      ),
    ),
    shippingData: t.Optional(
      t.Object(
        {
          address: t.Optional(
            t.Object(
              {
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.Union([
                    t.String({
                      description: 'Complement to the shipping address, in case it applies.',
                    }),
                    t.Null(),
                  ]),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.Number(), {
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              },
              { description: 'Address information.' },
            ),
          ),
          availableAddresses: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.String({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.Number(), {
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              }),
              { description: 'Array with information on the available addresses for the order.' },
            ),
          ),
          logisticsInfo: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                deliveryChannels: t.Optional(
                  t.Array(
                    t.Object({ id: t.Optional(t.String({ description: 'Delivery channel ID.' })) }),
                    { description: 'List of available delivery channels.' },
                  ),
                ),
                itemId: t.Optional(t.String({ description: 'Item ID.' })),
                itemIndex: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Index corresponding to the position of the object in the `items` array.',
                  }),
                ),
                selectedDeliveryChannel: t.Optional(
                  t.String({ description: 'Delivery channel selected by the customer.' }),
                ),
                selectedSla: t.Optional(t.String({ description: 'SLA selected by the customer.' })),
                shipsTo: t.Optional(
                  t.Array(t.String({ description: 'Three letter country code.' }), {
                    description: 'List of countries that the item may be shipped to.',
                  }),
                ),
                slas: t.Optional(
                  t.Array(
                    t.Object({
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
                      id: t.Optional(t.String({ description: 'SLA ID.' })),
                      listPrice: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'List price in cents.',
                        }),
                      ),
                      lockTTL: t.Optional(t.String({ description: 'Estimate date of delivery.' })),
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
                                t.Object(
                                  {
                                    addressType: t.Optional(
                                      t.String({
                                        description:
                                          'Type of address. For example, `Residential` or `Pickup`.',
                                      }),
                                    ),
                                    city: t.Optional(
                                      t.String({ description: 'City of the shipping address.' }),
                                    ),
                                    complement: t.Optional(
                                      t.Union([
                                        t.String({
                                          description:
                                            'Complement to the shipping address, in case it applies.',
                                        }),
                                        t.Null(),
                                      ]),
                                    ),
                                    country: t.Optional(
                                      t.String({
                                        description:
                                          'Three letter ISO code of the country of the shipping address.',
                                      }),
                                    ),
                                    geoCoordinates: t.Optional(
                                      t.Array(t.Number(), {
                                        description:
                                          'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                      }),
                                    ),
                                    neighborhood: t.Optional(
                                      t.String({
                                        description: 'Neighborhood of the shipping address.',
                                      }),
                                    ),
                                    number: t.Optional(
                                      t.String({
                                        description:
                                          'Number of the building, house or apartment in the shipping address.',
                                      }),
                                    ),
                                    postalCode: t.Optional(
                                      t.String({ description: 'Postal code.' }),
                                    ),
                                    reference: t.Optional(
                                      t.Union([
                                        t.String({
                                          description:
                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                        }),
                                        t.Null(),
                                      ]),
                                    ),
                                    state: t.Optional(
                                      t.String({ description: 'State of the shipping address.' }),
                                    ),
                                    street: t.Optional(
                                      t.String({ description: 'Street of the shipping address.' }),
                                    ),
                                  },
                                  { description: 'Address information.' },
                                ),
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
                              t.Union([t.String({ description: 'Friendly name.' }), t.Null()]),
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
                        t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
                      ),
                      shippingEstimate: t.Optional(
                        t.String({
                          description:
                            'Shipping estimate. For instance, Three business days will be represented `3bd`.',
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
                            'Transit time. For instance, "three business days" is represented `3bd`.',
                        }),
                      ),
                    }),
                    { description: 'Information on available SLAs.' },
                  ),
                ),
              }),
              {
                description:
                  'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
              },
            ),
          ),
          selectedAddresses: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.String({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.Number(), {
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              }),
              { description: 'Array with information on the selected addresses for the order.' },
            ),
          ),
        },
        { description: 'Shipping information pertinent to the order.' },
      ),
    ),
    storeId: t.Optional(t.Union([t.String({ description: 'ID of the store.' }), t.Null()])),
    storePreferencesData: t.Optional(
      t.Object(
        {},
        {
          description:
            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
        },
      ),
    ),
    subscriptionData: t.Optional(
      t.Union([t.Object({}, { description: 'Subscription information.' }), t.Null()]),
    ),
    totalizers: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
      }),
    ),
    userProfileId: t.Optional(
      t.String({ description: 'Unique ID associated with the customer profile.' }),
    ),
    userType: t.Optional(t.Union([t.String({ description: 'User type.' }), t.Null()])),
    value: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
      }),
    ),
  }),
  SetMultipleCustomFieldValuesParams: t.Object({ orderFormId: t.String(), appId: t.String() }),
  SetMultipleCustomFieldValuesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SetMultipleCustomFieldValuesBody: t.Object(
    {},
    { description: 'Here you must add the pairs of Field Name and Field Value.' },
  ),
  SetMultipleCustomFieldValuesResponse200: t.Unknown(),
  SetSingleCustomFieldValueParams: t.Object({
    orderFormId: t.String(),
    appId: t.String(),
    appFieldName: t.String(),
  }),
  SetSingleCustomFieldValueHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RemovesinglecustomfieldvalueParams: t.Object({
    orderFormId: t.String(),
    appId: t.String(),
    appFieldName: t.String(),
  }),
  RemovesinglecustomfieldvalueHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetCartInstallmentsParams: t.Object({ orderFormId: t.String() }),
  GetCartInstallmentsQuery: t.Object({ paymentSystem: t.Integer({ maximum: 9007199254740991 }) }),
  GetCartInstallmentsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ItemsParams: t.Object({ orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }) }),
  ItemsQuery: t.Object({
    allowedOutdatedData: t.Optional(t.Array(t.Unknown(), { default: ['paymentData'] })),
  }),
  ItemsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ItemsBody: t.Object({
    orderItems: t.Optional(
      t.Array(
        t.Object({
          id: t.String({ example: '2005', description: 'The ID of the SKU in VTEX platform.' }),
          index: t.Integer({
            maximum: 9007199254740991,
            example: 0,
            description: 'The position of the item in the array.',
          }),
          price: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1099,
              description:
                'Price of the item in cents. Send this value in case you want to make a bulk price change.',
            }),
          ),
          quantity: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 3,
            description: 'The quantity of the item (SKU) in the cart.',
          }),
          seller: t.String({ example: '1', description: 'The seller responsible for the SKU.' }),
        }),
        {
          description:
            'Array containing the cart items. Each object inside this array corresponds to a different item.',
        },
      ),
    ),
  }),
  ItemsResponse200: t.Object({
    allowManualPrice: t.Optional(
      t.Boolean({ description: 'Permission to modify item price manually.' }),
    ),
    availableAccounts: t.Optional(t.Array(t.String(), { description: 'Available accounts.' })),
    availableAddresses: t.Optional(
      t.Array(
        t.Object({
          addressId: t.Optional(t.String({ description: 'Address ID.' })),
          addressType: t.Optional(t.String({ description: 'Address type.' })),
          city: t.Optional(t.String({ description: 'City of the address.' })),
          complement: t.Optional(
            t.Union([t.String({ description: 'Complement to the address.' }), t.Null()]),
          ),
          country: t.Optional(
            t.String({ description: 'Country of the address. ISO three-letter code.' }),
          ),
          geoCoordinates: t.Optional(
            t.Array(t.Number(), {
              description:
                'Array containing two floats with geocoordinates, first longitude, then latitude.',
            }),
          ),
          isDisposable: t.Optional(
            t.Boolean({ description: 'Indicates whether address is disposable.' }),
          ),
          neighborhood: t.Optional(t.String({ description: 'Neighborhood of the address.' })),
          number: t.Optional(t.String({ description: 'Number of the address.' })),
          receiverName: t.Optional(t.String({ description: 'Name of the receiver.' })),
          reference: t.Optional(
            t.Union([
              t.String({ description: 'Reference that may help in the location of the address.' }),
              t.Null(),
            ]),
          ),
          state: t.Optional(t.String({ description: 'State of the address.' })),
          street: t.Optional(t.String({ description: 'Street of the address.' })),
        }),
        { description: 'Information on each available address.' },
      ),
    ),
    canEditData: t.Optional(t.Boolean({ description: 'Data can be edited.' })),
    clientPreferencesData: t.Optional(
      t.Object(
        {
          locale: t.Optional(
            t.String({ description: "Client's locale. Examples: `pt-BR` and `en-US`." }),
          ),
          optinNewsLetter: t.Optional(
            t.Boolean({
              description: '`true` if the client opted to receive newsletter from the store.',
              default: false,
            }),
          ),
        },
        { description: 'Object containing preferences from the client who placed the order.' },
      ),
    ),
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
          document: t.Optional(t.String({ description: 'Document informed by the customer.' })),
          documentType: t.Optional(
            t.String({ description: 'Type of the document informed by the customer.' }),
          ),
          email: t.Optional(t.String({ description: 'Email address.' })),
          firstName: t.Optional(t.String({ description: 'First name.' })),
          isCorporate: t.Optional(
            t.Boolean({ description: 'Indicates whether the customer is a legal entity.' }),
          ),
          lastName: t.Optional(t.String({ description: 'Last name.' })),
          phone: t.Optional(t.String({ description: 'Phone number.' })),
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
    commercialConditionData: t.Optional(
      t.Union([
        t.Object({}, { description: 'Object containing commercial condition information.' }),
        t.Null(),
      ]),
    ),
    customData: t.Optional(
      t.Union([t.Object({}, { description: 'Customer additional information.' }), t.Null()]),
    ),
    giftRegistryData: t.Optional(
      t.Union([t.Object({}, { description: 'Gift registry list information.' }), t.Null()]),
    ),
    hooksData: t.Optional(t.Union([t.Object({}, { description: 'Hooks information.' }), t.Null()])),
    ignoreProfileData: t.Optional(t.Boolean({ description: 'Ignore customer profile data.' })),
    invoiceData: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: "Object containing information pertinent to the order's invoice." },
        ),
        t.Null(),
      ]),
    ),
    isCheckedIn: t.Optional(t.Boolean({ description: 'Indicates whether order is checked in.' })),
    itemMetadata: t.Optional(
      t.Object(
        {
          items: t.Optional(
            t.Array(
              t.Object({
                detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
                ean: t.Optional(
                  t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
                ),
                id: t.Optional(t.String({ description: 'Item ID.' })),
                imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
                name: t.Optional(t.String({ description: 'Product name.' })),
                productId: t.Optional(t.String({ description: 'Product ID.' })),
                refId: t.Optional(t.String({ description: 'Ref ID.' })),
                seller: t.Optional(t.String({ description: 'Seller.' })),
                skuName: t.Optional(t.String({ description: 'SKU name.' })),
              }),
              { description: 'List of objects containing metadata on each item in the order.' },
            ),
          ),
        },
        { description: 'Item metadata.' },
      ),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          additionalInfo: t.Optional(
            t.Object(
              {
                brandId: t.Optional(t.String({ description: 'Brand ID.' })),
                brandName: t.Optional(t.String({ description: 'Brand name.' })),
                dimension: t.Optional(t.Union([t.String({ description: 'Dimension.' }), t.Null()])),
                offeringInfo: t.Optional(
                  t.Union([t.String({ description: 'Offering information.' }), t.Null()]),
                ),
                offeringType: t.Optional(
                  t.Union([t.String({ description: 'Offering type.' }), t.Null()]),
                ),
                offeringTypeId: t.Optional(
                  t.Union([t.String({ description: 'Offering type ID.' }), t.Null()]),
                ),
              },
              { description: 'Additional information.' },
            ),
          ),
          attachments: t.Optional(
            t.Array(t.String(), { description: 'Array containing information on attachments.' }),
          ),
          availability: t.Optional(t.String({ description: 'Availability.' })),
          bundleItems: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Service identifier.' }),
                ),
                name: t.Optional(t.String({ description: 'Service name.' })),
                price: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Service price in cents.' }),
                ),
                type: t.Optional(t.String({ description: 'Service type.' })),
              }),
              {
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              },
            ),
          ),
          detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
          ean: t.Optional(
            t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
          ),
          id: t.Optional(t.String({ description: 'ID of the item.' })),
          imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
          isGift: t.Optional(t.Boolean({ description: 'Indicates whether item is a gift.' })),
          listPrice: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'List price in cents.' }),
          ),
          manualPrice: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'Manual price in cents.' }),
              t.Null(),
            ]),
          ),
          manualPriceAppliedBy: t.Optional(
            t.Union([
              t.String({ description: 'User that applied the manual price, if that is the case.' }),
              t.Null(),
            ]),
          ),
          manufacturerCode: t.Optional(
            t.Union([t.String({ description: 'Manufacturer code.' }), t.Null()]),
          ),
          measurementUnit: t.Optional(t.String({ description: 'Measurement unit.' })),
          modalType: t.Optional(t.Union([t.String({ description: 'Modal type.' }), t.Null()])),
          name: t.Optional(t.String({ description: 'Product name.' })),
          parentAssemblyBinding: t.Optional(
            t.Union([t.String({ description: 'Parent assembly binding.' }), t.Null()]),
          ),
          parentItemIndex: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'Parent item index.' }),
              t.Null(),
            ]),
          ),
          preSaleDate: t.Optional(t.Union([t.String({ description: 'Presale date.' }), t.Null()])),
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
          productCategories: t.Optional(
            t.Object(
              {
                '{ID}': t.Optional(
                  t.String({
                    description: 'Product category corresponding to the ID in the field key.',
                  }),
                ),
              },
              { description: 'Object, where each field is an ID from `productCategoryIds`.' },
            ),
          ),
          productCategoryIds: t.Optional(t.String({ description: 'Product category IDs.' })),
          productId: t.Optional(t.String({ description: 'Product ID.' })),
          productRefId: t.Optional(t.String({ description: 'Product Ref ID.' })),
          quantity: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Quantity.' })),
          refId: t.Optional(t.String({ description: 'Ref ID.' })),
          rewardValue: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Reward value in cents.' }),
          ),
          seller: t.Optional(t.String({ description: 'Seller.' })),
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
          skuName: t.Optional(t.String({ description: 'SKU name.' })),
          tax: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Tax value in cents.' }),
          ),
          uniqueId: t.Optional(t.String({ description: 'Unique ID.' })),
          unitMultiplier: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Unit multiplier.' }),
          ),
        }),
        { description: 'Information on each item in the order.' },
      ),
    ),
    itemsOrdination: t.Optional(
      t.Object(
        {
          ascending: t.Optional(
            t.Boolean({ description: 'Indicates whether the ordering is ascending.' }),
          ),
          criteria: t.Optional(
            t.String({ description: 'Criteria adopted to order the items in the list.' }),
          ),
        },
        {
          description:
            'Object containing information about the ordering of items within the orderForm.',
        },
      ),
    ),
    loggedIn: t.Optional(
      t.Boolean({ description: 'Indicates whether the user is logged into the store.' }),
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
            t.Union([
              t.String({
                description: 'utmi_campaign (internal utm).',
                default: 'utmi_campaign-example',
              }),
              t.Null(),
            ]),
          ),
          utmiPage: t.Optional(
            t.Union([
              t.String({ description: 'utmi_page (internal utm).', default: 'utmi_page-example' }),
              t.Null(),
            ]),
          ),
          utmiPart: t.Optional(
            t.Union([
              t.String({ description: 'utmi_part (internal utm).', default: 'utmi_part-example' }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        },
      ),
    ),
    messages: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Array containing an object for each message generated by our servers while processing the request.',
      }),
    ),
    openTextField: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
          default: 'open-text-example',
        }),
        t.Null(),
      ]),
    ),
    orderFormId: t.Optional(
      t.String({ description: 'ID of the orderForm corresponding to a specific cart.' }),
    ),
    paymentData: t.Optional(
      t.Object(
        {
          giftCards: t.Optional(
            t.Array(
              t.Object({
                balance: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Gift card balance in cents.',
                  }),
                ),
                id: t.Optional(t.String({ description: 'Gift card ID.' })),
                inUse: t.Optional(
                  t.Boolean({ description: 'Indicates whether gift card is in use.' }),
                ),
                isSpecialCard: t.Optional(
                  t.Boolean({ description: 'Indicates whether gift card is special.' }),
                ),
                name: t.Optional(t.String({ description: 'Gift card name.' })),
                redemptionCode: t.Optional(t.String({ description: 'Gift card redemption code.' })),
                value: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Gift card value in cents.',
                  }),
                ),
              }),
              { description: 'Gift card information, if it applies to the order.' },
            ),
          ),
          transactions: t.Optional(
            t.Array(
              t.Object({
                isActive: t.Optional(
                  t.Boolean({ description: 'Indicates whether transaction is active.' }),
                ),
                merchantName: t.Optional(t.String({ description: 'Merchant name.' })),
                payments: t.Optional(
                  t.Array(
                    t.Object({
                      accountId: t.Optional(t.String({ description: 'Account ID.' })),
                      bin: t.Optional(t.String({ description: 'Bin.' })),
                      installments: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of installments.',
                        }),
                      ),
                      paymentSystem: t.Optional(t.String({ description: 'Payment system.' })),
                      referenceValue: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                        }),
                      ),
                      value: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Value including interest, in case it applies. Displayed in cents.',
                        }),
                      ),
                    }),
                    { description: 'Information on each payment.' },
                  ),
                ),
                sharedTransaction: t.Optional(
                  t.Boolean({ description: 'Indicates whather transaction is shared.' }),
                ),
                transactionId: t.Optional(t.String({ description: 'Transaction ID.' })),
              }),
              { description: 'Information on each transaction pertinent to the order.' },
            ),
          ),
        },
        { description: "Information on the order's payment." },
      ),
    ),
    profileProvider: t.Optional(t.String({ description: 'Profile provider.' })),
    ratesAndBenefitsData: t.Optional(
      t.Object(
        {
          rateAndBenefitsIdentifiers: t.Optional(
            t.Array(t.String(), { description: 'List with rates and benefits identifiers.' }),
          ),
          teaser: t.Optional(
            t.Array(t.String(), { description: 'List with rates and benefits teasers.' }),
          ),
        },
        { description: 'Information on rates and benefits that apply to the order.' },
      ),
    ),
    salesChannel: t.Optional(
      t.String({
        description: 'Attribute created by the seller, in their VTEX store configuration.',
      }),
    ),
    selectableGifts: t.Optional(
      t.Array(t.Unknown(), {
        description: 'Array containing the data of the item selected as a gift.',
      }),
    ),
    sellers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Seller ID.' })),
          logo: t.Optional(t.Union([t.String({ description: 'Seller logo.' }), t.Null()])),
          name: t.Optional(t.String({ description: 'Seller name.' })),
        }),
        { description: 'Information on each seller.' },
      ),
    ),
    shippingData: t.Optional(
      t.Object(
        {
          address: t.Optional(
            t.Object(
              {
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.Union([
                    t.String({
                      description: 'Complement to the shipping address, in case it applies.',
                    }),
                    t.Null(),
                  ]),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.Number(), {
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              },
              { description: 'Address information.' },
            ),
          ),
          availableAddresses: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.String({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.Number(), {
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              }),
              { description: 'Array with information on the available addresses for the order.' },
            ),
          ),
          logisticsInfo: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                deliveryChannels: t.Optional(
                  t.Array(
                    t.Object({ id: t.Optional(t.String({ description: 'Delivery channel ID.' })) }),
                    { description: 'List of available delivery channels.' },
                  ),
                ),
                itemId: t.Optional(t.String({ description: 'Item ID.' })),
                itemIndex: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Index corresponding to the position of the object in the `items` array.',
                  }),
                ),
                selectedDeliveryChannel: t.Optional(
                  t.String({ description: 'Delivery channel selected by the customer.' }),
                ),
                selectedSla: t.Optional(t.String({ description: 'SLA selected by the customer.' })),
                shipsTo: t.Optional(
                  t.Array(t.String({ description: 'Three letter country code.' }), {
                    description: 'List of countries that the item may be shipped to.',
                  }),
                ),
                slas: t.Optional(
                  t.Array(
                    t.Object({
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
                      id: t.Optional(t.String({ description: 'SLA ID.' })),
                      listPrice: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'List price in cents.',
                        }),
                      ),
                      lockTTL: t.Optional(t.String({ description: 'Estimate date of delivery.' })),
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
                                t.Object(
                                  {
                                    addressType: t.Optional(
                                      t.String({
                                        description:
                                          'Type of address. For example, `Residential` or `Pickup`.',
                                      }),
                                    ),
                                    city: t.Optional(
                                      t.String({ description: 'City of the shipping address.' }),
                                    ),
                                    complement: t.Optional(
                                      t.Union([
                                        t.String({
                                          description:
                                            'Complement to the shipping address, in case it applies.',
                                        }),
                                        t.Null(),
                                      ]),
                                    ),
                                    country: t.Optional(
                                      t.String({
                                        description:
                                          'Three letter ISO code of the country of the shipping address.',
                                      }),
                                    ),
                                    geoCoordinates: t.Optional(
                                      t.Array(t.Number(), {
                                        description:
                                          'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                      }),
                                    ),
                                    neighborhood: t.Optional(
                                      t.String({
                                        description: 'Neighborhood of the shipping address.',
                                      }),
                                    ),
                                    number: t.Optional(
                                      t.String({
                                        description:
                                          'Number of the building, house or apartment in the shipping address.',
                                      }),
                                    ),
                                    postalCode: t.Optional(
                                      t.String({ description: 'Postal code.' }),
                                    ),
                                    reference: t.Optional(
                                      t.Union([
                                        t.String({
                                          description:
                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                        }),
                                        t.Null(),
                                      ]),
                                    ),
                                    state: t.Optional(
                                      t.String({ description: 'State of the shipping address.' }),
                                    ),
                                    street: t.Optional(
                                      t.String({ description: 'Street of the shipping address.' }),
                                    ),
                                  },
                                  { description: 'Address information.' },
                                ),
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
                              t.Union([t.String({ description: 'Friendly name.' }), t.Null()]),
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
                        t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
                      ),
                      shippingEstimate: t.Optional(
                        t.String({
                          description:
                            'Shipping estimate. For instance, Three business days will be represented `3bd`.',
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
                            'Transit time. For instance, "three business days" is represented `3bd`.',
                        }),
                      ),
                    }),
                    { description: 'Information on available SLAs.' },
                  ),
                ),
              }),
              {
                description:
                  'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
              },
            ),
          ),
          selectedAddresses: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.String({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.Number(), {
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              }),
              { description: 'Array with information on the selected addresses for the order.' },
            ),
          ),
        },
        { description: 'Shipping information pertinent to the order.' },
      ),
    ),
    storeId: t.Optional(t.Union([t.String({ description: 'ID of the store.' }), t.Null()])),
    storePreferencesData: t.Optional(
      t.Object(
        {},
        {
          description:
            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
        },
      ),
    ),
    subscriptionData: t.Optional(
      t.Union([t.Object({}, { description: 'Subscription information.' }), t.Null()]),
    ),
    totalizers: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
      }),
    ),
    userProfileId: t.Optional(
      t.String({ description: 'Unique ID associated with the customer profile.' }),
    ),
    userType: t.Optional(t.Union([t.String({ description: 'User type.' }), t.Null()])),
    value: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
      }),
    ),
  }),
  RemoveAllItemsParams: t.Object({
    orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }),
  }),
  RemoveAllItemsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RemoveAllItemsBody: t.Object(
    {},
    { title: '', description: 'This object must be empty.', default: {} },
  ),
  RemoveAllItemsResponse200: t.Object({}),
  ItemsUpdateParams: t.Object({
    orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }),
  }),
  ItemsUpdateQuery: t.Object({
    allowedOutdatedData: t.Optional(t.Array(t.Unknown(), { default: ['paymentData'] })),
  }),
  ItemsUpdateHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ItemsUpdateBody: t.Object({
    orderItems: t.Optional(
      t.Array(
        t.Object({
          index: t.Integer({
            maximum: 9007199254740991,
            example: 0,
            description: 'The position of the item in the array.',
          }),
          quantity: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 3,
            description: 'The quantity of the item in the cart.',
          }),
        }),
        {
          description:
            'Array containing the cart items. Each object inside this array corresponds to a different item.',
        },
      ),
    ),
  }),
  ItemsUpdateResponse200: t.Object({
    allowManualPrice: t.Optional(
      t.Boolean({ description: 'Permission to modify item price manually.' }),
    ),
    availableAccounts: t.Optional(t.Array(t.String(), { description: 'Available accounts.' })),
    availableAddresses: t.Optional(
      t.Array(
        t.Object({
          addressId: t.Optional(t.String({ description: 'Address ID.' })),
          addressType: t.Optional(t.String({ description: 'Address type.' })),
          city: t.Optional(t.String({ description: 'City of the address.' })),
          complement: t.Optional(
            t.Union([t.String({ description: 'Complement to the address.' }), t.Null()]),
          ),
          country: t.Optional(
            t.String({ description: 'Country of the address. ISO three-letter code.' }),
          ),
          geoCoordinates: t.Optional(
            t.Array(t.String(), { description: 'List with the two geocoordinates.' }),
          ),
          isDisposable: t.Optional(
            t.Boolean({ description: 'Indicates whether address is disposable.' }),
          ),
          neighborhood: t.Optional(t.String({ description: 'Neighborhood of the address.' })),
          number: t.Optional(t.String({ description: 'Number of the address.' })),
          receiverName: t.Optional(t.String({ description: 'Name of the receiver.' })),
          reference: t.Optional(
            t.Union([
              t.String({ description: 'Reference that may help in the location of the address.' }),
              t.Null(),
            ]),
          ),
          state: t.Optional(t.String({ description: 'State of the address.' })),
          street: t.Optional(t.String({ description: 'Street of the address.' })),
        }),
        { description: 'Information on each available address.' },
      ),
    ),
    canEditData: t.Optional(t.Boolean({ description: 'Data can be edited.' })),
    clientPreferencesData: t.Optional(
      t.Object(
        {
          locale: t.Optional(
            t.String({ description: "Client's locale. Examples: `pt-BR` and `en-US`." }),
          ),
          optinNewsLetter: t.Optional(
            t.Boolean({
              description: '`true` if the client opted to receive newsletter from the store.',
              default: false,
            }),
          ),
        },
        { description: 'Object containing preferences from the client who placed the order.' },
      ),
    ),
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
          document: t.Optional(t.String({ description: 'Document informed by the customer.' })),
          documentType: t.Optional(
            t.String({ description: 'Type of the document informed by the customer.' }),
          ),
          email: t.Optional(t.String({ description: 'Email address.' })),
          firstName: t.Optional(t.String({ description: 'First name.' })),
          isCorporate: t.Optional(
            t.Boolean({ description: 'Indicates whether the customer is a legal entity.' }),
          ),
          lastName: t.Optional(t.String({ description: 'Last name.' })),
          phone: t.Optional(t.String({ description: 'Phone number.' })),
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
    commercialConditionData: t.Optional(
      t.Union([
        t.Object({}, { description: 'Object containing commercial condition information.' }),
        t.Null(),
      ]),
    ),
    customData: t.Optional(
      t.Union([t.Object({}, { description: 'Customer additional information.' }), t.Null()]),
    ),
    giftRegistryData: t.Optional(
      t.Union([t.Object({}, { description: 'Gift registry list information.' }), t.Null()]),
    ),
    hooksData: t.Optional(t.Union([t.Object({}, { description: 'Hooks information.' }), t.Null()])),
    ignoreProfileData: t.Optional(t.Boolean({ description: 'Ignore customer profile data.' })),
    invoiceData: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: "Object containing information pertinent to the order's invoice." },
        ),
        t.Null(),
      ]),
    ),
    isCheckedIn: t.Optional(t.Boolean({ description: 'Indicates whether order is checked in.' })),
    itemMetadata: t.Optional(
      t.Object(
        {
          items: t.Optional(
            t.Array(
              t.Object({
                detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
                ean: t.Optional(
                  t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
                ),
                id: t.Optional(t.String({ description: 'Item ID.' })),
                imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
                name: t.Optional(t.String({ description: 'Product name.' })),
                productId: t.Optional(t.String({ description: 'Product ID.' })),
                refId: t.Optional(t.String({ description: 'Ref ID.' })),
                seller: t.Optional(t.String({ description: 'Seller.' })),
                skuName: t.Optional(t.String({ description: 'SKU name.' })),
              }),
              { description: 'List of objects containing metadata on each item in the order.' },
            ),
          ),
        },
        { description: 'Item metadata.' },
      ),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          additionalInfo: t.Optional(
            t.Object(
              {
                brandId: t.Optional(t.String({ description: 'Brand ID.' })),
                brandName: t.Optional(t.String({ description: 'Brand name.' })),
                dimension: t.Optional(t.Union([t.String({ description: 'Dimension.' }), t.Null()])),
                offeringInfo: t.Optional(
                  t.Union([t.String({ description: 'Offering information.' }), t.Null()]),
                ),
                offeringType: t.Optional(
                  t.Union([t.String({ description: 'Offering type.' }), t.Null()]),
                ),
                offeringTypeId: t.Optional(
                  t.Union([t.String({ description: 'Offering type ID.' }), t.Null()]),
                ),
              },
              { description: 'Additional information.' },
            ),
          ),
          attachments: t.Optional(
            t.Array(t.String(), { description: 'Array containing information on attachments.' }),
          ),
          availability: t.Optional(t.String({ description: 'Availability.' })),
          bundleItems: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Service identifier.' }),
                ),
                name: t.Optional(t.String({ description: 'Service name.' })),
                price: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Service price in cents.' }),
                ),
                type: t.Optional(t.String({ description: 'Service type.' })),
              }),
              {
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              },
            ),
          ),
          detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
          ean: t.Optional(
            t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
          ),
          id: t.Optional(t.String({ description: 'ID of the item.' })),
          imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
          isGift: t.Optional(t.Boolean({ description: 'Indicates whether item is a gift.' })),
          listPrice: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'List price in cents.' }),
          ),
          manualPrice: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'Manual price in cents.' }),
              t.Null(),
            ]),
          ),
          manualPriceAppliedBy: t.Optional(
            t.Union([
              t.String({ description: 'User that applied the manual price, if that is the case.' }),
              t.Null(),
            ]),
          ),
          manufacturerCode: t.Optional(
            t.Union([t.String({ description: 'Manufacturer code.' }), t.Null()]),
          ),
          measurementUnit: t.Optional(t.String({ description: 'Measurement unit.' })),
          modalType: t.Optional(t.Union([t.String({ description: 'Modal type.' }), t.Null()])),
          name: t.Optional(t.String({ description: 'Product name.' })),
          parentAssemblyBinding: t.Optional(
            t.Union([t.String({ description: 'Parent assembly binding.' }), t.Null()]),
          ),
          parentItemIndex: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'Parent item index.' }),
              t.Null(),
            ]),
          ),
          preSaleDate: t.Optional(t.Union([t.String({ description: 'Presale date.' }), t.Null()])),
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
          productCategories: t.Optional(
            t.Object(
              {
                '{ID}': t.Optional(
                  t.String({
                    description: 'Product category corresponding to the ID in the field key.',
                  }),
                ),
              },
              { description: 'Object, where each field is an ID from `productCategoryIds`.' },
            ),
          ),
          productCategoryIds: t.Optional(t.String({ description: 'Product category IDs.' })),
          productId: t.Optional(t.String({ description: 'Product ID.' })),
          productRefId: t.Optional(t.String({ description: 'Product Ref ID.' })),
          quantity: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Quantity.' })),
          refId: t.Optional(t.String({ description: 'Ref ID.' })),
          rewardValue: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Reward value in cents.' }),
          ),
          seller: t.Optional(t.String({ description: 'Seller.' })),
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
          skuName: t.Optional(t.String({ description: 'SKU name.' })),
          tax: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Tax value in cents.' }),
          ),
          uniqueId: t.Optional(t.String({ description: 'Unique ID.' })),
          unitMultiplier: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Unit multiplier.' }),
          ),
        }),
        { description: 'Information on each item in the order.' },
      ),
    ),
    itemsOrdination: t.Optional(
      t.Object(
        {
          ascending: t.Optional(
            t.Boolean({ description: 'Indicates whether the ordering is ascending.' }),
          ),
          criteria: t.Optional(
            t.String({ description: 'Criteria adopted to order the items in the list.' }),
          ),
        },
        {
          description:
            'Object containing information about the ordering of items within the `orderForm`.',
        },
      ),
    ),
    loggedIn: t.Optional(
      t.Boolean({ description: 'Indicates whether the user is logged into the store.' }),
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
            t.Union([
              t.String({
                description: 'utmi_campaign (internal utm).',
                default: 'utmi_campaign-example',
              }),
              t.Null(),
            ]),
          ),
          utmiPage: t.Optional(
            t.Union([
              t.String({ description: 'utmi_page (internal utm).', default: 'utmi_page-example' }),
              t.Null(),
            ]),
          ),
          utmiPart: t.Optional(
            t.Union([
              t.String({ description: 'utmi_part (internal utm).', default: 'utmi_part-example' }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        },
      ),
    ),
    messages: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Array containing an object for each message generated by our servers while processing the request.',
      }),
    ),
    openTextField: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
          default: 'open-text-example',
        }),
        t.Null(),
      ]),
    ),
    orderFormId: t.Optional(
      t.String({ description: 'ID of the orderForm corresponding to a specific cart.' }),
    ),
    paymentData: t.Optional(
      t.Object(
        {
          giftCards: t.Optional(
            t.Array(
              t.Object({
                balance: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Gift card balance in cents.',
                  }),
                ),
                id: t.Optional(t.String({ description: 'Gift card ID.' })),
                inUse: t.Optional(
                  t.Boolean({ description: 'Indicates whether gift card is in use.' }),
                ),
                isSpecialCard: t.Optional(
                  t.Boolean({ description: 'Indicates whether gift card is special.' }),
                ),
                name: t.Optional(t.String({ description: 'Gift card name.' })),
                redemptionCode: t.Optional(t.String({ description: 'Gift card redemption code.' })),
                value: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Gift card value in cents.',
                  }),
                ),
              }),
              { description: 'Gift card information, if it applies to the order.' },
            ),
          ),
          transactions: t.Optional(
            t.Array(
              t.Object({
                isActive: t.Optional(
                  t.Boolean({ description: 'Indicates whether transaction is active.' }),
                ),
                merchantName: t.Optional(t.String({ description: 'Merchant name.' })),
                payments: t.Optional(
                  t.Array(
                    t.Object({
                      accountId: t.Optional(t.String({ description: 'Account ID.' })),
                      bin: t.Optional(t.String({ description: 'Bin.' })),
                      installments: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of installments.',
                        }),
                      ),
                      paymentSystem: t.Optional(t.String({ description: 'Payment system.' })),
                      referenceValue: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                        }),
                      ),
                      value: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Value including interest, in case it applies. Displayed in cents.',
                        }),
                      ),
                    }),
                    { description: 'Information on each payment.' },
                  ),
                ),
                sharedTransaction: t.Optional(
                  t.Boolean({ description: 'Indicates whather transaction is shared.' }),
                ),
                transactionId: t.Optional(t.String({ description: 'Transaction ID.' })),
              }),
              { description: 'Information on each transaction pertinent to the order.' },
            ),
          ),
        },
        { description: "Information on the order's payment." },
      ),
    ),
    profileProvider: t.Optional(t.String({ description: 'Profile provider.' })),
    ratesAndBenefitsData: t.Optional(
      t.Object(
        {
          rateAndBenefitsIdentifiers: t.Optional(
            t.Array(t.String(), { description: 'List with rates and benefits identifiers.' }),
          ),
          teaser: t.Optional(
            t.Array(t.String(), { description: 'List with rates and benefits teasers.' }),
          ),
        },
        { description: 'Information on rates and benefits that apply to the order.' },
      ),
    ),
    salesChannel: t.Optional(
      t.String({
        description: 'Attribute created by the seller, in their VTEX store configuration.',
      }),
    ),
    selectableGifts: t.Optional(
      t.Array(t.Unknown(), {
        description: 'Array containing the data of the item selected as a gift.',
      }),
    ),
    sellers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Seller ID.' })),
          logo: t.Optional(t.Union([t.String({ description: 'Seller logo.' }), t.Null()])),
          name: t.Optional(t.String({ description: 'Seller name.' })),
        }),
        { description: 'Information on each seller.' },
      ),
    ),
    shippingData: t.Optional(
      t.Object(
        {
          address: t.Optional(
            t.Object(
              {
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.Union([
                    t.String({
                      description: 'Complement to the shipping address, in case it applies.',
                    }),
                    t.Null(),
                  ]),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              },
              { description: 'Address information.' },
            ),
          ),
          availableAddresses: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.String({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              }),
              { description: 'Array with information on the available addresses for the order.' },
            ),
          ),
          logisticsInfo: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                deliveryChannels: t.Optional(
                  t.Array(
                    t.Object({ id: t.Optional(t.String({ description: 'Delivery channel ID.' })) }),
                    { description: 'List of available delivery channels.' },
                  ),
                ),
                itemId: t.Optional(t.String({ description: 'Item ID.' })),
                itemIndex: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Index corresponding to the position of the object in the `items` array.',
                  }),
                ),
                selectedDeliveryChannel: t.Optional(
                  t.String({ description: 'Delivery channel selected by the customer.' }),
                ),
                selectedSla: t.Optional(t.String({ description: 'SLA selected by the customer.' })),
                shipsTo: t.Optional(
                  t.Array(t.String({ description: 'Three letter country code.' }), {
                    description: 'List of countries that the item may be shipped to.',
                  }),
                ),
                slas: t.Optional(
                  t.Array(
                    t.Object({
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
                      id: t.Optional(t.String({ description: 'SLA ID.' })),
                      listPrice: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'List price in cents.',
                        }),
                      ),
                      lockTTL: t.Optional(t.String({ description: 'Estimate date of delivery.' })),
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
                                t.Object(
                                  {
                                    addressType: t.Optional(
                                      t.String({
                                        description:
                                          'Type of address. For example, `Residential` or `Pickup`.',
                                      }),
                                    ),
                                    city: t.Optional(
                                      t.String({ description: 'City of the shipping address.' }),
                                    ),
                                    complement: t.Optional(
                                      t.Union([
                                        t.String({
                                          description:
                                            'Complement to the shipping address, in case it applies.',
                                        }),
                                        t.Null(),
                                      ]),
                                    ),
                                    country: t.Optional(
                                      t.String({
                                        description:
                                          'Three letter ISO code of the country of the shipping address.',
                                      }),
                                    ),
                                    geoCoordinates: t.Optional(
                                      t.Array(t.String(), {
                                        description:
                                          'Array with two strings with geocoordinates, first latitude, then longitude.',
                                      }),
                                    ),
                                    neighborhood: t.Optional(
                                      t.String({
                                        description: 'Neighborhood of the shipping address.',
                                      }),
                                    ),
                                    number: t.Optional(
                                      t.String({
                                        description:
                                          'Number of the building, house or apartment in the shipping address.',
                                      }),
                                    ),
                                    postalCode: t.Optional(
                                      t.String({ description: 'Postal code.' }),
                                    ),
                                    reference: t.Optional(
                                      t.Union([
                                        t.String({
                                          description:
                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                        }),
                                        t.Null(),
                                      ]),
                                    ),
                                    state: t.Optional(
                                      t.String({ description: 'State of the shipping address.' }),
                                    ),
                                    street: t.Optional(
                                      t.String({ description: 'Street of the shipping address.' }),
                                    ),
                                  },
                                  { description: 'Address information.' },
                                ),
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
                              t.Union([t.String({ description: 'Friendly name.' }), t.Null()]),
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
              }),
              {
                description:
                  'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
              },
            ),
          ),
          selectedAddresses: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.String({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              }),
              { description: 'Array with information on the selected addresses for the order.' },
            ),
          ),
        },
        { description: 'Shipping information pertinent to the order.' },
      ),
    ),
    storeId: t.Optional(t.Union([t.String({ description: 'ID of the store.' }), t.Null()])),
    storePreferencesData: t.Optional(
      t.Object(
        {},
        {
          description:
            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
        },
      ),
    ),
    subscriptionData: t.Optional(
      t.Union([t.Object({}, { description: 'Subscription information.' }), t.Null()]),
    ),
    totalizers: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
      }),
    ),
    userProfileId: t.Optional(
      t.String({ description: 'Unique ID associated with the customer profile.' }),
    ),
    userType: t.Optional(t.Union([t.String({ description: 'User type.' }), t.Null()])),
    value: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total value of the order without separating cents. For example, $24.99 is represented as `2499`.',
      }),
    ),
  }),
  PriceChangeParams: t.Object({
    orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }),
    itemIndex: t.String(),
  }),
  PriceChangeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ClearorderFormMessagesParams: t.Object({
    orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }),
  }),
  ClearorderFormMessagesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ClearorderFormMessagesBody: t.Object(
    {},
    { title: '', description: 'This object must be empty.', default: {} },
  ),
  ClearorderFormMessagesResponse200: t.Object({
    allowManualPrice: t.Optional(
      t.Boolean({ description: 'Permission to modify item price manually.' }),
    ),
    availableAccounts: t.Optional(t.Array(t.String(), { description: 'Available accounts.' })),
    availableAddresses: t.Optional(
      t.Array(
        t.Object({
          addressId: t.Optional(t.String({ description: 'Address ID.' })),
          addressType: t.Optional(t.String({ description: 'Address type.' })),
          city: t.Optional(t.String({ description: 'City of the address.' })),
          complement: t.Optional(
            t.Union([t.String({ description: 'Complement to the address.' }), t.Null()]),
          ),
          country: t.Optional(
            t.String({ description: 'Country of the address. ISO three-letter code.' }),
          ),
          geoCoordinates: t.Optional(
            t.Array(t.Number(), {
              description:
                'Array containing two floats with geocoordinates, first longitude, then latitude.',
            }),
          ),
          isDisposable: t.Optional(
            t.Boolean({ description: 'Indicates whether address is disposable.' }),
          ),
          neighborhood: t.Optional(t.String({ description: 'Neighborhood of the address.' })),
          number: t.Optional(t.String({ description: 'Number of the address.' })),
          receiverName: t.Optional(t.String({ description: 'Name of the receiver.' })),
          reference: t.Optional(
            t.Union([
              t.String({ description: 'Reference that may help in the location of the address.' }),
              t.Null(),
            ]),
          ),
          state: t.Optional(t.String({ description: 'State of the address.' })),
          street: t.Optional(t.String({ description: 'Street of the address.' })),
        }),
        { description: 'Information on each available address.' },
      ),
    ),
    canEditData: t.Optional(t.Boolean({ description: 'Data can be edited.' })),
    clientPreferencesData: t.Optional(
      t.Object(
        {
          locale: t.Optional(
            t.String({ description: "Client's locale. Examples: `pt-BR` and `en-US`." }),
          ),
          optinNewsLetter: t.Optional(
            t.Boolean({
              description: '`true` if the client opted to receive newsletter from the store.',
              default: false,
            }),
          ),
        },
        { description: 'Object containing preferences from the client who placed the order.' },
      ),
    ),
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
          document: t.Optional(t.String({ description: 'Document informed by the customer.' })),
          documentType: t.Optional(
            t.String({ description: 'Type of the document informed by the customer.' }),
          ),
          email: t.Optional(t.String({ description: 'Email address.' })),
          firstName: t.Optional(t.String({ description: 'First name.' })),
          isCorporate: t.Optional(
            t.Boolean({ description: 'Indicates whether the customer is a legal entity.' }),
          ),
          lastName: t.Optional(t.String({ description: 'Last name.' })),
          phone: t.Optional(t.String({ description: 'Phone number.' })),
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
    commercialConditionData: t.Optional(
      t.Union([
        t.Object({}, { description: 'Object containing commercial condition information.' }),
        t.Null(),
      ]),
    ),
    customData: t.Optional(
      t.Union([t.Object({}, { description: 'Customer additional information.' }), t.Null()]),
    ),
    giftRegistryData: t.Optional(
      t.Union([t.Object({}, { description: 'Gift registry list information.' }), t.Null()]),
    ),
    hooksData: t.Optional(t.Union([t.Object({}, { description: 'Hooks information.' }), t.Null()])),
    ignoreProfileData: t.Optional(t.Boolean({ description: 'Ignore customer profile data.' })),
    invoiceData: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: "Object containing information pertinent to the order's invoice." },
        ),
        t.Null(),
      ]),
    ),
    isCheckedIn: t.Optional(t.Boolean({ description: 'Indicates whether order is checked in.' })),
    itemMetadata: t.Optional(
      t.Object(
        {
          items: t.Optional(
            t.Array(
              t.Object({
                detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
                ean: t.Optional(
                  t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
                ),
                id: t.Optional(t.String({ description: 'Item ID.' })),
                imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
                name: t.Optional(t.String({ description: 'Product name.' })),
                productId: t.Optional(t.String({ description: 'Product ID.' })),
                refId: t.Optional(t.String({ description: 'Ref ID.' })),
                seller: t.Optional(t.String({ description: 'Seller.' })),
                skuName: t.Optional(t.String({ description: 'SKU name.' })),
              }),
              { description: 'List of objects containing metadata on each item in the order.' },
            ),
          ),
        },
        { description: 'Item metadata.' },
      ),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          additionalInfo: t.Optional(
            t.Object(
              {
                brandId: t.Optional(t.String({ description: 'Brand ID.' })),
                brandName: t.Optional(t.String({ description: 'Brand name.' })),
                dimension: t.Optional(t.Union([t.String({ description: 'Dimension.' }), t.Null()])),
                offeringInfo: t.Optional(
                  t.Union([t.String({ description: 'Offering information.' }), t.Null()]),
                ),
                offeringType: t.Optional(
                  t.Union([t.String({ description: 'Offering type.' }), t.Null()]),
                ),
                offeringTypeId: t.Optional(
                  t.Union([t.String({ description: 'Offering type ID.' }), t.Null()]),
                ),
              },
              { description: 'Additional information.' },
            ),
          ),
          attachments: t.Optional(
            t.Array(t.String(), { description: 'Array containing information on attachments.' }),
          ),
          availability: t.Optional(t.String({ description: 'Availability.' })),
          bundleItems: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Service identifier.' }),
                ),
                name: t.Optional(t.String({ description: 'Service name.' })),
                price: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Service price in cents.' }),
                ),
                type: t.Optional(t.String({ description: 'Service type.' })),
              }),
              {
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              },
            ),
          ),
          detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
          ean: t.Optional(
            t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
          ),
          id: t.Optional(t.String({ description: 'ID of the item.' })),
          imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
          isGift: t.Optional(t.Boolean({ description: 'Indicates whether item is a gift.' })),
          listPrice: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'List price in cents.' }),
          ),
          manualPrice: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'Manual price in cents.' }),
              t.Null(),
            ]),
          ),
          manualPriceAppliedBy: t.Optional(
            t.Union([
              t.String({ description: 'User that applied the manual price, if that is the case.' }),
              t.Null(),
            ]),
          ),
          manufacturerCode: t.Optional(
            t.Union([t.String({ description: 'Manufacturer code.' }), t.Null()]),
          ),
          measurementUnit: t.Optional(t.String({ description: 'Measurement unit.' })),
          modalType: t.Optional(t.Union([t.String({ description: 'Modal type.' }), t.Null()])),
          name: t.Optional(t.String({ description: 'Product name.' })),
          parentAssemblyBinding: t.Optional(
            t.Union([t.String({ description: 'Parent assembly binding.' }), t.Null()]),
          ),
          parentItemIndex: t.Optional(
            t.Union([
              t.Integer({ maximum: 9007199254740991, description: 'Parent item index.' }),
              t.Null(),
            ]),
          ),
          preSaleDate: t.Optional(t.Union([t.String({ description: 'Presale date.' }), t.Null()])),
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
          productCategories: t.Optional(
            t.Object(
              {
                '{ID}': t.Optional(
                  t.String({
                    description: 'Product category corresponding to the ID in the field key.',
                  }),
                ),
              },
              { description: 'Object, where each field is an ID from `productCategoryIds`.' },
            ),
          ),
          productCategoryIds: t.Optional(t.String({ description: 'Product category IDs.' })),
          productId: t.Optional(t.String({ description: 'Product ID.' })),
          productRefId: t.Optional(t.String({ description: 'Product Ref ID.' })),
          quantity: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Quantity.' })),
          refId: t.Optional(t.String({ description: 'Ref ID.' })),
          rewardValue: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Reward value in cents.' }),
          ),
          seller: t.Optional(t.String({ description: 'Seller.' })),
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
          skuName: t.Optional(t.String({ description: 'SKU name.' })),
          tax: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Tax value in cents.' }),
          ),
          uniqueId: t.Optional(t.String({ description: 'Unique ID.' })),
          unitMultiplier: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Unit multiplier.' }),
          ),
        }),
        { description: 'Information on each item in the order.' },
      ),
    ),
    itemsOrdination: t.Optional(
      t.Object(
        {
          ascending: t.Optional(
            t.Boolean({ description: 'Indicates whether the ordering is ascending.' }),
          ),
          criteria: t.Optional(
            t.String({ description: 'Criteria adopted to order the items in the list.' }),
          ),
        },
        {
          description:
            'Object containing information about the ordering of items within the orderForm.',
        },
      ),
    ),
    loggedIn: t.Optional(
      t.Boolean({ description: 'Indicates whether the user is logged into the store.' }),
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
            t.Union([
              t.String({
                description: 'utmi_campaign (internal utm).',
                default: 'utmi_campaign-example',
              }),
              t.Null(),
            ]),
          ),
          utmiPage: t.Optional(
            t.Union([
              t.String({ description: 'utmi_page (internal utm)', default: 'utmi_page-example' }),
              t.Null(),
            ]),
          ),
          utmiPart: t.Optional(
            t.Union([
              t.String({ description: 'utmi_part (internal utm).', default: 'utmi_part-example' }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        },
      ),
    ),
    messages: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Array containing an object for each message generated by our servers while processing the request.',
      }),
    ),
    openTextField: t.Optional(
      t.Union([
        t.String({
          description:
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
          default: 'open-text-example',
        }),
        t.Null(),
      ]),
    ),
    orderFormId: t.Optional(
      t.String({ description: 'ID of the orderForm corresponding to a specific cart.' }),
    ),
    paymentData: t.Optional(
      t.Object(
        {
          giftCards: t.Optional(
            t.Array(
              t.Object({
                balance: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Gift card balance in cents.',
                  }),
                ),
                id: t.Optional(t.String({ description: 'Gift card ID.' })),
                inUse: t.Optional(
                  t.Boolean({ description: 'Indicates whether gift card is in use.' }),
                ),
                isSpecialCard: t.Optional(
                  t.Boolean({ description: 'Indicates whether gift card is special.' }),
                ),
                name: t.Optional(t.String({ description: 'Gift card name.' })),
                redemptionCode: t.Optional(t.String({ description: 'Gift card redemption code.' })),
                value: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Gift card value in cents.',
                  }),
                ),
              }),
              { description: 'Gift card information, if it applies to the order.' },
            ),
          ),
          transactions: t.Optional(
            t.Array(
              t.Object({
                isActive: t.Optional(
                  t.Boolean({ description: 'Indicates whether transaction is active.' }),
                ),
                merchantName: t.Optional(t.String({ description: 'Merchant name.' })),
                payments: t.Optional(
                  t.Array(
                    t.Object({
                      accountId: t.Optional(t.String({ description: 'Account ID.' })),
                      bin: t.Optional(t.String({ description: 'Bin.' })),
                      installments: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of installments.',
                        }),
                      ),
                      paymentSystem: t.Optional(t.String({ description: 'Payment system.' })),
                      referenceValue: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                        }),
                      ),
                      value: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Value including interest, in case it applies. Displayed in cents.',
                        }),
                      ),
                    }),
                    { description: 'Information on each payment.' },
                  ),
                ),
                sharedTransaction: t.Optional(
                  t.Boolean({ description: 'Indicates whather transaction is shared.' }),
                ),
                transactionId: t.Optional(t.String({ description: 'Transaction ID.' })),
              }),
              { description: 'Information on each transaction pertinent to the order.' },
            ),
          ),
        },
        { description: "Information on the order's payment." },
      ),
    ),
    profileProvider: t.Optional(t.String({ description: 'Profile provider.' })),
    ratesAndBenefitsData: t.Optional(
      t.Object(
        {
          rateAndBenefitsIdentifiers: t.Optional(
            t.Array(t.String(), { description: 'List with rates and benefits identifiers.' }),
          ),
          teaser: t.Optional(
            t.Array(t.String(), { description: 'List with rates and benefits teasers.' }),
          ),
        },
        { description: 'Information on rates and benefits that apply to the order.' },
      ),
    ),
    salesChannel: t.Optional(
      t.String({
        description: 'Attribute created by the seller, in their VTEX store configuration.',
      }),
    ),
    selectableGifts: t.Optional(
      t.Array(t.Unknown(), {
        description: 'Array containing the data of the item selected as a gift.',
      }),
    ),
    sellers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Seller ID.' })),
          logo: t.Optional(t.Union([t.String({ description: 'Seller logo.' }), t.Null()])),
          name: t.Optional(t.String({ description: 'Seller name.' })),
        }),
        { description: 'Information on each seller.' },
      ),
    ),
    shippingData: t.Optional(
      t.Object(
        {
          address: t.Optional(
            t.Object(
              {
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.Union([
                    t.String({
                      description: 'Complement to the shipping address, in case it applies.',
                    }),
                    t.Null(),
                  ]),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.Number(), {
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              },
              { description: 'Address information.' },
            ),
          ),
          availableAddresses: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.String({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.Number(), {
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              }),
              { description: 'Array with information on the available addresses for the order.' },
            ),
          ),
          logisticsInfo: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                deliveryChannels: t.Optional(
                  t.Array(
                    t.Object({ id: t.Optional(t.String({ description: 'Delivery channel ID.' })) }),
                    { description: 'List of available delivery channels.' },
                  ),
                ),
                itemId: t.Optional(t.String({ description: 'Item ID.' })),
                itemIndex: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Index corresponding to the position of the object in the `items` array.',
                  }),
                ),
                selectedDeliveryChannel: t.Optional(
                  t.String({ description: 'Delivery channel selected by the customer.' }),
                ),
                selectedSla: t.Optional(t.String({ description: 'SLA selected by the customer.' })),
                shipsTo: t.Optional(
                  t.Array(t.String({ description: 'Three letter country code.' }), {
                    description: 'List of countries that the item may be shipped to.',
                  }),
                ),
                slas: t.Optional(
                  t.Array(
                    t.Object({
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
                      id: t.Optional(t.String({ description: 'SLA ID.' })),
                      listPrice: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'List price in cents.',
                        }),
                      ),
                      lockTTL: t.Optional(t.String({ description: 'Estimate date of delivery.' })),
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
                                t.Object(
                                  {
                                    addressType: t.Optional(
                                      t.String({
                                        description:
                                          'Type of address. For example, `Residential` or `Pickup`.',
                                      }),
                                    ),
                                    city: t.Optional(
                                      t.String({ description: 'City of the shipping address.' }),
                                    ),
                                    complement: t.Optional(
                                      t.Union([
                                        t.String({
                                          description:
                                            'Complement to the shipping address, in case it applies.',
                                        }),
                                        t.Null(),
                                      ]),
                                    ),
                                    country: t.Optional(
                                      t.String({
                                        description:
                                          'Three letter ISO code of the country of the shipping address.',
                                      }),
                                    ),
                                    geoCoordinates: t.Optional(
                                      t.Array(t.Number(), {
                                        description:
                                          'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                      }),
                                    ),
                                    neighborhood: t.Optional(
                                      t.String({
                                        description: 'Neighborhood of the shipping address.',
                                      }),
                                    ),
                                    number: t.Optional(
                                      t.String({
                                        description:
                                          'Number of the building, house or apartment in the shipping address.',
                                      }),
                                    ),
                                    postalCode: t.Optional(
                                      t.String({ description: 'Postal code.' }),
                                    ),
                                    reference: t.Optional(
                                      t.Union([
                                        t.String({
                                          description:
                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                        }),
                                        t.Null(),
                                      ]),
                                    ),
                                    state: t.Optional(
                                      t.String({ description: 'State of the shipping address.' }),
                                    ),
                                    street: t.Optional(
                                      t.String({ description: 'Street of the shipping address.' }),
                                    ),
                                  },
                                  { description: 'Address information.' },
                                ),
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
                              t.Union([t.String({ description: 'Friendly name.' }), t.Null()]),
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
                        t.Integer({ maximum: 9007199254740991, description: 'Price in cents.' }),
                      ),
                      shippingEstimate: t.Optional(
                        t.String({
                          description:
                            'Shipping estimate. For instance, Three business days will be represented `3bd`.',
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
                            'Transit time. For instance, "three business days" is represented `3bd`.',
                        }),
                      ),
                    }),
                    { description: 'Information on available SLAs.' },
                  ),
                ),
              }),
              {
                description:
                  'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
              },
            ),
          ),
          selectedAddresses: t.Optional(
            t.Array(
              t.Object({
                addressId: t.Optional(t.String({ description: 'Address ID.' })),
                addressType: t.Optional(
                  t.String({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                complement: t.Optional(
                  t.String({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: t.Optional(
                  t.Array(t.Number(), {
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: t.Optional(
                  t.Boolean({ description: 'Indicates whether address is disposable.' }),
                ),
                neighborhood: t.Optional(
                  t.String({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: t.Optional(
                  t.String({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                receiverName: t.Optional(
                  t.String({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                    t.Null(),
                  ]),
                ),
                state: t.Optional(t.String({ description: 'State of the shipping address.' })),
                street: t.Optional(t.String({ description: 'Street of the shipping address.' })),
              }),
              { description: 'Array with information on the selected addresses for the order.' },
            ),
          ),
        },
        { description: 'Shipping information pertinent to the order.' },
      ),
    ),
    storeId: t.Optional(t.Union([t.String({ description: 'ID of the store.' }), t.Null()])),
    storePreferencesData: t.Optional(
      t.Object(
        {},
        {
          description:
            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
        },
      ),
    ),
    subscriptionData: t.Optional(
      t.Union([t.Object({}, { description: 'Subscription information.' }), t.Null()]),
    ),
    totalizers: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
      }),
    ),
    userProfileId: t.Optional(
      t.String({ description: 'Unique ID associated with the customer profile.' }),
    ),
    userType: t.Optional(t.Union([t.String({ description: 'User type.' }), t.Null()])),
    value: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
      }),
    ),
  }),
  IgnoreProfileDataParams: t.Object({
    orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }),
  }),
  IgnoreProfileDataHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  IgnoreProfileDataBody: t.Object({
    ignoreProfileData: t.Optional(
      t.Boolean({
        description: 'Indicates whether profile data should be ignored.',
        default: false,
      }),
    ),
  }),
  PlaceOrderFromExistingOrderFormParams: t.Object({
    orderFormId: t.String({ default: 'ede846222cd44046ba6c638442c3505a' }),
  }),
  PlaceOrderFromExistingOrderFormHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PlaceOrderFromExistingOrderFormBody: t.Object(
    {
      interestValue: t.Integer({
        maximum: 9007199254740991,
        description: 'Interest rate to be used in case it applies.',
        default: 0,
      }),
      optinNewsLetter: t.Optional(
        t.Boolean({
          title: 'optinNewsLetter',
          description: 'True if the shopper opted to receive the newsletter.',
          default: false,
        }),
      ),
      referenceId: t.String({
        title: 'referenceId',
        description:
          'ID of the `orderForm` corresponding to the cart from which to place the order. This is the same as the `orderFormId` parameter.',
        default: '41a22925298a4ddca95318131a25b000',
      }),
      referenceValue: t.Integer({
        maximum: 9007199254740991,
        description:
          'Reference value of the order for calculating interest if that is the case. Can be equal to the total value and does not separate cents. For example, $24.99 is represented `2499`.',
        default: 6800,
      }),
      savePersonalData: t.Optional(
        t.Boolean({
          title: 'savePersonalData',
          description:
            "`true` if the shopper's data provided during checkout should be saved for future reference.",
          default: false,
        }),
      ),
      value: t.Integer({
        maximum: 9007199254740991,
        description:
          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
        default: 6800,
      }),
    },
    { title: '' },
  ),
  PlaceOrderFromExistingOrderFormResponse200: t.Object({}),
  CartSimulationQuery: t.Object({
    RnbBehavior: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    sc: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  CartSimulationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CartSimulationBody: t.Object({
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
    postalCode: t.Optional(t.String({ example: '12345-000', description: 'Postal code.' })),
  }),
  CartSimulationResponse200: t.Object({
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
  PlaceOrderQuery: t.Object({
    sc: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  PlaceOrderHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PlaceOrderBody: t.Object({
    clientProfileData: t.Object(
      {
        corporateDocument: t.Optional(
          t.String({
            description: 'Corporate document, if the customer is a legal entity.',
            default: '12345678000100',
          }),
        ),
        corporateName: t.Optional(
          t.String({
            description: 'Company name, if the customer is a legal entity.',
            default: 'company-name',
          }),
        ),
        corporatePhone: t.Optional(
          t.String({
            description: 'Corporate phone number, if the customer is a legal entity.',
            default: '+551100988887777',
          }),
        ),
        document: t.Optional(
          t.String({
            description: 'Document number informed by the customer.',
            default: '123456789',
          }),
        ),
        documentType: t.Optional(
          t.String({
            description: 'Type of the document informed by the customer.',
            default: 'cpf',
          }),
        ),
        email: t.String({
          description: "Customer's email address.",
          default: 'customer@examplemail.com',
        }),
        firstName: t.Optional(
          t.String({ description: "Customer's first name.", default: 'first-name' }),
        ),
        isCorporate: t.Optional(
          t.Boolean({ description: '`true` if the customer is a legal entity.', default: false }),
        ),
        lastName: t.Optional(
          t.String({ description: "Customer's last name.", default: 'last-name' }),
        ),
        phone: t.Optional(
          t.String({ description: "Customer's phone number.", default: '+55110988887777' }),
        ),
        stateInscription: t.Optional(
          t.String({
            description: 'State inscription, if the customer is a legal entity.',
            default: '12345678',
          }),
        ),
        tradeName: t.Optional(
          t.String({
            description: 'Trade name, if the customer is a legal entity.',
            default: 'trade-name',
          }),
        ),
      },
      {
        description:
          "Customer's profile information. The `email` functions as a customer's ID.\n\r\n\rFor customers already in your database, sending only the email address is enough to register the order to the shopper’s existing account.\n\r\n\r> If the shopper exists in you database but is not logged in, sending other profile information along with the email will cause the platform to fail placing the order. This happens because this action is interpreted as an attempt to edit profile data, which is not possible unless the customer is logged in to the store.",
      },
    ),
    items: t.Array(
      t.Object(
        {
          attachments: t.Optional(
            t.Array(t.String(), { description: 'Array containing information on attachments.' }),
          ),
          bundleItems: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(
                  t.String({ example: 'id-example', description: 'Service identifier.' }),
                ),
                name: t.Optional(
                  t.String({ example: 'name-example', description: 'Service name.' }),
                ),
                price: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 199,
                    description: 'Service price. The last two digits are the cents.',
                  }),
                ),
                type: t.Optional(
                  t.String({ example: 'type-example', description: 'Service type.' }),
                ),
              }),
              {
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              },
            ),
          ),
          commission: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 10, description: 'Comission.' }),
          ),
          freightCommission: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 10, description: 'Freight comission' }),
          ),
          id: t.String({ example: '123', description: 'The SKU ID.' }),
          isGift: t.Optional(
            t.Boolean({ description: 'Indicates whether the order is a gift.', default: false }),
          ),
          itemAttachment: t.Optional(
            t.Object(
              {
                content: t.Optional(
                  t.String({
                    example: 'content-example',
                    description:
                      'Content referring to the customization requested by the customer.',
                  }),
                ),
                name: t.Optional(
                  t.String({ example: 'name-example', description: 'Attachment name.' }),
                ),
              },
              { description: 'Item attachment.' },
            ),
          ),
          measurementUnit: t.Optional(
            t.String({ description: 'SKU measurement unit.', default: 'g' }),
          ),
          price: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 2499,
              description:
                'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
            }),
          ),
          priceTags: t.Optional(
            t.Array(
              t.Object({
                identifier: t.Optional(
                  t.String({
                    description: 'Price tag identifier.',
                    default: '1234abc-5678b-1234c',
                  }),
                ),
                isPercentual: t.Optional(
                  t.Boolean({
                    description: '`true` if price tag value is applied through a percentage.',
                    default: false,
                  }),
                ),
                name: t.Optional(
                  t.String({
                    description: 'Price tag name.',
                    default: 'discount@name-1234abc-5678b-1234c',
                  }),
                ),
                rawValue: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Price tag raw value.',
                    default: -12,
                  }),
                ),
                value: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Price tag value.',
                    default: -1200,
                  }),
                ),
              }),
              {
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              },
            ),
          ),
          quantity: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 1,
            description: 'The quantity of items of this specific SKU in the cart to be simulated.',
          }),
          seller: t.String({
            example: '1',
            description:
              'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
          }),
          unitMultiplier: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'SKU unit multiplier.',
              default: 1,
            }),
          ),
        },
        { example: { id: '123456789', quantity: 1, seller: '1' } },
      ),
      { description: "Array of objects containing information on each of the order's items." },
    ),
    marketingData: t.Optional(
      t.Object({
        coupon: t.Optional(
          t.String({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
            default: 'free-shipping',
          }),
        ),
        utmCampaign: t.Optional(t.String({ description: 'UTM campaign', default: 'Black friday' })),
        utmMedium: t.Optional(t.String({ description: 'UTM medium.', default: 'CPC' })),
        utmSource: t.Optional(t.String({ description: 'UTM source.', default: 'Facebook' })),
        utmiCampaign: t.Optional(
          t.String({
            description: 'utmi_campaign (internal utm)',
            default: 'utmi_campaign-exmaple',
          }),
        ),
        utmiPage: t.Optional(
          t.String({ description: 'utmi_page (internal utm)', default: 'utmi_page-example' }),
        ),
        utmiPart: t.Optional(
          t.String({ description: 'utmi_part (internal utm)', default: 'utmi_part-exmaple' }),
        ),
      }),
    ),
    openTextField: t.Optional(
      t.String({
        description:
          'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
        default: 'open-text-example',
      }),
    ),
    paymentData: t.Object(
      {
        giftCardMessages: t.Optional(
          t.Array(t.Unknown(), { description: 'Array of gift card messages.' }),
        ),
        giftCards: t.Optional(
          t.Array(
            t.Object({
              balance: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 500,
                  description: 'Gift card balance.',
                }),
              ),
              id: t.Optional(
                t.String({
                  example: '1390324156495k195pmab4rall3di',
                  description: 'Gift card ID.',
                }),
              ),
              inUse: t.Optional(
                t.Boolean({ example: true, description: 'Indicates whether gift card is in use.' }),
              ),
              isSpecialCard: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Indicates whether gift card is special.',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'name-example', description: 'Gift card name.' }),
              ),
              redemptionCode: t.String({
                example: 'HYUO-TEZZ-QFFT-HTFR',
                description: 'Gift card redemption code.',
              }),
              value: t.Integer({
                maximum: 9007199254740991,
                example: 500,
                description: 'Gift card value.',
              }),
            }),
            { description: 'Gift card information, if it applies to the order.' },
          ),
        ),
        paymentSystems: t.Optional(
          t.Array(
            t.Object({
              description: t.Optional(
                t.String({ description: 'Description.', default: 'description-example' }),
              ),
              groupName: t.Optional(
                t.String({ example: 'creditCardPaymentGroup', description: 'Payment group name.' }),
              ),
              id: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 2,
                  description: 'Payment system ID.',
                }),
              ),
              isCustom: t.Optional(
                t.Boolean({ description: 'Indicates whether it is custom.', default: false }),
              ),
              name: t.Optional(t.String({ example: 'Visa', description: 'Payment system name.' })),
              requiresDocument: t.Optional(
                t.Boolean({
                  description: 'Indicates whether a document is required.',
                  default: false,
                }),
              ),
              selected: t.Optional(
                t.Boolean({
                  description: 'Indicates whether this payment system has been selected.',
                  default: false,
                }),
              ),
              stringId: t.Optional(t.String({ description: 'String ID.', default: '12345abc' })),
              template: t.Optional(
                t.String({ description: 'Template.', default: 'creditCardPaymentGroup-template' }),
              ),
              validator: t.Optional(
                t.Object(
                  {
                    cardCodeMask: t.Optional(
                      t.String({ example: '999', description: 'Card code mask.' }),
                    ),
                    cardCodeRegex: t.Optional(
                      t.String({ example: '[^0-9]', description: 'Card code regular expression.' }),
                    ),
                    mask: t.Optional(
                      t.String({ example: '9999 9999 9999 9999', description: 'Validator mask.' }),
                    ),
                    regex: t.Optional(t.String({ example: '^4', description: '' })),
                    weights: t.Optional(
                      t.Array(t.Integer({ maximum: 9007199254740991 }), {
                        description: 'Weights.',
                        default: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2],
                      }),
                    ),
                  },
                  { description: 'Payment system validator.' },
                ),
              ),
            }),
            { description: 'Information on payment systems.' },
          ),
        ),
        payments: t.Array(
          t.Object(
            {
              accountId: t.Optional(
                t.String({ description: 'Account ID.', default: 'accountID-example' }),
              ),
              bin: t.Optional(t.String({ description: 'Payment bin.', default: '2' })),
              installments: t.Integer({
                maximum: 9007199254740991,
                description: 'Number of installments.',
                default: 2,
              }),
              paymentSystem: t.String({ description: 'Payment system.', default: '12' }),
              referenceValue: t.Integer({
                maximum: 9007199254740991,
                description: 'Reference value for calculating interest rates, in case it applies.',
                default: 16175,
              }),
              value: t.Integer({
                maximum: 9007199254740991,
                description: 'Value including interest, in case it applies.',
                default: 16175,
              }),
            },
            { description: '' },
          ),
          { description: 'Payment information.' },
        ),
        updateStatus: t.Optional(
          t.String({
            description:
              'Indicates whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
            default: 'updated',
          }),
        ),
      },
      { description: 'Payment infomation.' },
    ),
    salesAssociateData: t.Optional(
      t.Object(
        {
          salesAssociateId: t.Optional(
            t.String({
              description:
                'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
              default: 'seller123',
            }),
          ),
        },
        { description: 'Sales Associate information.' },
      ),
    ),
    shippingData: t.Object(
      {
        address: t.Optional(
          t.Object(
            {
              addressId: t.Optional(t.String({ description: 'Address ID.', default: 'Home' })),
              addressType: t.Optional(
                t.String({
                  example: 'residential',
                  description:
                    'Type of address. For example, `Residential` or `Pickup`, among others.',
                }),
              ),
              city: t.Optional(
                t.String({
                  description: 'City of the shipping address.',
                  default: 'Rio de Janeiro',
                }),
              ),
              complement: t.Optional(
                t.String({
                  description: 'Complement to the shipping address in case it applies.',
                  default: '3rd floor',
                }),
              ),
              country: t.Optional(
                t.String({
                  description: 'Three letter ISO code of the country of the shipping address.',
                  default: 'BRA',
                }),
              ),
              geoCoordinates: t.Optional(
                t.Array(t.Number({ example: -47.924747467041016 }), {
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  default: [-47.924747467041016, -15.832582473754883],
                }),
              ),
              neighborhood: t.Optional(
                t.String({
                  description: 'Neighborhood of the shipping address.',
                  default: 'Botafogo',
                }),
              ),
              number: t.Optional(
                t.String({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                  default: '300',
                }),
              ),
              postalCode: t.Optional(
                t.String({ description: 'Postal Code.', default: '12345-000' }),
              ),
              receiverName: t.Optional(
                t.String({
                  description: 'Name of the person who is going to receive the order.',
                  default: 'receiver-name',
                }),
              ),
              reference: t.Optional(
                t.String({
                  description:
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                  default: 'Grey building',
                }),
              ),
              state: t.Optional(
                t.String({
                  description: 'State of the shipping address.',
                  default: 'Rio de Janeiro',
                }),
              ),
              street: t.Optional(
                t.String({
                  description: 'Street of the shipping address.',
                  default: 'Praia de Botafogo',
                }),
              ),
            },
            {
              description:
                'Shipping address.\n\r\n\rFor customers already in your data base, it is enough to send this object only with an `addressId`, which you may obtain from a [Cart simulation request](https://developers.vtex.com/vtex-rest-api/reference/shopping-cart#cartsimulation), for example.',
            },
          ),
        ),
        logisticsInfo: t.Optional(
          t.Array(
            t.Object({
              deliveryWindow: t.Optional(
                t.Object(
                  {
                    endDateUtc: t.Optional(
                      t.String({
                        description: 'Delivery window ending day and time in UTC.',
                        default: '2021-07-13T23:59:59+00:00',
                      }),
                    ),
                    lisPrice: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Delivery window list price.',
                        default: 0,
                      }),
                    ),
                    price: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Delivery window price.',
                        default: 0,
                      }),
                    ),
                    startDateUtc: t.Optional(
                      t.String({
                        description: 'Delivery window starting day and time in UTC.',
                        default: '2021-07-13T00:00:00+00:00',
                      }),
                    ),
                    tax: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Delivery window tax.',
                        default: 0,
                      }),
                    ),
                  },
                  {
                    description:
                      'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                  },
                ),
              ),
              itemIndex: t.Integer({
                maximum: 9007199254740991,
                description: 'Index of the item in the `items` array, starting from 0.',
                default: 0,
              }),
              lockTTL: t.Optional(
                t.String({ description: 'Logistics reservation waiting time.', default: '8d' }),
              ),
              price: t.Integer({
                maximum: 9007199254740991,
                description:
                  "Shipping price for the item. Does not account for the whole order's shipping price.",
                default: 1099,
              }),
              selectedSla: t.String({
                description: 'Selected shipping option',
                default: 'Express',
              }),
              shippingEstimate: t.Optional(
                t.String({
                  description: 'Estimated time until delivery for the item.',
                  default: '7d',
                }),
              ),
            }),
            { description: 'Array of objects containing logistics information of each item.' },
          ),
        ),
        updateStatus: t.Optional(
          t.String({
            description:
              'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
            default: 'updated',
          }),
        ),
      },
      { description: 'Shipping information.' },
    ),
  }),
  PlaceOrderResponse200: t.Object({
    orderForm: t.Optional(
      t.Union([
        t.String({
          description:
            'This is `null` since this request does not depend on any previously existing orderForm information in the platform.',
        }),
        t.Null(),
      ]),
    ),
    orders: t.Optional(
      t.Array(
        t.Object({
          allowCancelation: t.Optional(
            t.Boolean({ description: 'Indicates whether cancelation is allowed.' }),
          ),
          allowChangeSeller: t.Optional(
            t.Boolean({ description: 'Indicates whether seller changing is allowed.' }),
          ),
          allowEdition: t.Optional(
            t.Boolean({ description: 'Indicates whether edition is allowed.' }),
          ),
          checkedInPickupPointId: t.Optional(
            t.Union([t.String({ description: 'Checked in pickuppoint.' }), t.Null()]),
          ),
          clientProfileData: t.Optional(
            t.Object(
              {
                corporateDocument: t.Optional(
                  t.Union([
                    t.String({
                      description: 'Corporate document, if the customer is a legal entity.',
                    }),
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
                  t.String({ description: 'Document informed by the customer.' }),
                ),
                documentType: t.Optional(
                  t.String({ description: 'Type of the document informed by the customer.' }),
                ),
                email: t.Optional(t.String({ description: 'Email address.' })),
                firstName: t.Optional(t.String({ description: 'First name.' })),
                isCorporate: t.Optional(
                  t.Boolean({ description: 'Indicates whether the customer is a legal entity.' }),
                ),
                lastName: t.Optional(t.String({ description: 'Last name.' })),
                phone: t.Optional(t.String({ description: 'Phone number.' })),
                profileCompleteOnLoading: t.Optional(
                  t.Boolean({ description: 'Indicates whether profile is complete on loading.' }),
                ),
                profileErrorOnLoading: t.Optional(
                  t.Union([
                    t.Boolean({
                      description: 'Indicates whether profile presents error on loading.',
                    }),
                    t.Null(),
                  ]),
                ),
                stateInscription: t.Optional(
                  t.Union([
                    t.String({
                      description: 'State inscription, if the customer is a legal entity.',
                    }),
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
          creationDate: t.Optional(t.String({ description: 'Creation date.' })),
          followUpEmail: t.Optional(t.String({ description: 'Follow up email address.' })),
          hostName: t.Optional(t.String({ description: 'Host name.' })),
          isCheckedIn: t.Optional(
            t.Boolean({ description: 'Indicates whether order is checked in.', default: false }),
          ),
          isCompleted: t.Optional(
            t.Boolean({ description: 'Indicates whether order is completed.' }),
          ),
          isUserDataVisible: t.Optional(
            t.Boolean({ description: 'Indicates whether user data is visible.' }),
          ),
          itemMetadata: t.Optional(
            t.Object(
              {
                items: t.Optional(
                  t.Array(
                    t.Object({
                      detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
                      ean: t.Optional(
                        t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
                      ),
                      id: t.Optional(t.String({ description: 'Item ID.' })),
                      imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
                      name: t.Optional(t.String({ description: 'Product name.' })),
                      productId: t.Optional(t.String({ description: 'Product ID.' })),
                      refId: t.Optional(t.String({ description: 'Ref ID.' })),
                      seller: t.Optional(t.String({ description: 'Seller.' })),
                      skuName: t.Optional(t.String({ description: 'SKU name.' })),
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
          items: t.Optional(
            t.Array(
              t.Object({
                additionalInfo: t.Optional(
                  t.Object(
                    {
                      brandId: t.Optional(t.String({ description: 'Brand ID.' })),
                      brandName: t.Optional(t.String({ description: 'Brand name.' })),
                      dimension: t.Optional(
                        t.Union([t.String({ description: 'Dimension.' }), t.Null()]),
                      ),
                      offeringInfo: t.Optional(
                        t.Union([t.String({ description: 'Offering information.' }), t.Null()]),
                      ),
                      offeringType: t.Optional(
                        t.Union([t.String({ description: 'Offering type.' }), t.Null()]),
                      ),
                      offeringTypeId: t.Optional(
                        t.Union([t.String({ description: 'Offering type ID.' }), t.Null()]),
                      ),
                    },
                    { description: 'Additional information.' },
                  ),
                ),
                attachments: t.Optional(
                  t.Array(t.String(), {
                    description: 'Array containing information on attachments.',
                  }),
                ),
                availability: t.Optional(t.String({ description: 'Availability' })),
                bundleItems: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Service identifier.',
                        }),
                      ),
                      name: t.Optional(t.String({ description: 'Service name.' })),
                      price: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Service price in cents.',
                        }),
                      ),
                      type: t.Optional(t.String({ description: 'Service type.' })),
                    }),
                    {
                      description:
                        'Information on services sold along with the SKU. Example: a gift package.',
                    },
                  ),
                ),
                detailUrl: t.Optional(t.String({ description: 'Detail URL.' })),
                ean: t.Optional(
                  t.Union([t.String({ description: 'European Article Number.' }), t.Null()]),
                ),
                id: t.Optional(t.String({ description: 'ID of the item.' })),
                imageUrl: t.Optional(t.String({ description: 'Image URL.' })),
                isGift: t.Optional(t.Boolean({ description: 'Indicates whether item is a gift.' })),
                listPrice: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'List price in cents.' }),
                ),
                manualPrice: t.Optional(
                  t.Union([
                    t.Integer({ maximum: 9007199254740991, description: 'Manual price in cents.' }),
                    t.Null(),
                  ]),
                ),
                manualPriceAppliedBy: t.Optional(
                  t.Union([
                    t.String({
                      description: 'User that applied the manual price, if that is the case.',
                    }),
                    t.Null(),
                  ]),
                ),
                manufacturerCode: t.Optional(
                  t.Union([t.String({ description: 'Manufacturer code.' }), t.Null()]),
                ),
                measurementUnit: t.Optional(t.String({ description: 'Measurement unit' })),
                modalType: t.Optional(
                  t.Union([t.String({ description: 'Modal type.' }), t.Null()]),
                ),
                name: t.Optional(t.String({ description: 'Product name.' })),
                parentAssemblyBinding: t.Optional(
                  t.Union([t.String({ description: 'Parent assembly binding.' }), t.Null()]),
                ),
                parentItemIndex: t.Optional(
                  t.Union([
                    t.Integer({ maximum: 9007199254740991, description: 'Parent item index.' }),
                    t.Null(),
                  ]),
                ),
                preSaleDate: t.Optional(
                  t.Union([t.String({ description: 'Presale date.' }), t.Null()]),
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
                      rawValue: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Price tag raw value.',
                        }),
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
                priceValidUntil: t.Optional(
                  t.String({ description: 'Price expiration date and time.' }),
                ),
                productCategories: t.Optional(
                  t.Object(
                    {
                      '{ID}': t.Optional(
                        t.String({
                          description: 'Product category corresponding to the ID in the field key.',
                        }),
                      ),
                    },
                    { description: 'Object, where each field is an ID from `productCategoryIds`.' },
                  ),
                ),
                productCategoryIds: t.Optional(t.String({ description: 'Product category IDs.' })),
                productId: t.Optional(t.String({ description: 'Product ID.' })),
                productRefId: t.Optional(t.String({ description: 'Product Ref ID.' })),
                quantity: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Quantity.' }),
                ),
                refId: t.Optional(t.String({ description: 'Ref ID.' })),
                rewardValue: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Reward value in cents.' }),
                ),
                seller: t.Optional(t.String({ description: 'Seller.' })),
                sellerChain: t.Optional(
                  t.Array(t.String({ description: 'Seller.' }), {
                    description:
                      'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                  }),
                ),
                sellingPrice: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                  }),
                ),
                skuName: t.Optional(t.String({ description: 'SKU name.' })),
                tax: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Tax value in cents.' }),
                ),
                uniqueId: t.Optional(t.String({ description: 'Unique ID.' })),
                unitMultiplier: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Unit multiplier' }),
                ),
              }),
              { description: 'Information on each item in the order.' },
            ),
          ),
          lastChange: t.Optional(t.String({ description: 'Last change.' })),
          merchantName: t.Optional(
            t.Union([t.String({ description: 'Merchant name.' }), t.Null()]),
          ),
          orderFormCreationDate: t.Optional(
            t.String({ description: '`orderForm` creation date.' }),
          ),
          orderGroup: t.Optional(
            t.String({
              description:
                'Order group. Orders that involve different sellers are split into different orders of a same order group.',
            }),
          ),
          orderId: t.Optional(
            t.String({ description: 'ID of the order in the Order Management System (OMS).' }),
          ),
          paymentData: t.Optional(
            t.Object(
              {
                giftCards: t.Optional(
                  t.Array(
                    t.Object({
                      balance: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Gift card balance in cents.',
                        }),
                      ),
                      id: t.Optional(t.String({ description: 'Gift card ID.' })),
                      inUse: t.Optional(
                        t.Boolean({ description: 'Indicates whether gift card is in use.' }),
                      ),
                      isSpecialCard: t.Optional(
                        t.Boolean({ description: 'Indicates whether gift card is special.' }),
                      ),
                      name: t.Optional(t.String({ description: 'Gift card name.' })),
                      redemptionCode: t.Optional(
                        t.String({ description: 'Gift card redemption code.' }),
                      ),
                      value: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Gift card value in cents.',
                        }),
                      ),
                    }),
                    { description: 'Gift card information, if it applies to the order.' },
                  ),
                ),
                transactions: t.Optional(
                  t.Array(
                    t.Object({
                      isActive: t.Optional(
                        t.Boolean({ description: 'Indicates whether transaction is active.' }),
                      ),
                      merchantName: t.Optional(t.String({ description: 'Merchant name.' })),
                      payments: t.Optional(
                        t.Array(
                          t.Object({
                            accountId: t.Optional(t.String({ description: 'Account ID.' })),
                            bin: t.Optional(t.String({ description: 'Bin.' })),
                            installments: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'Number of installments.',
                              }),
                            ),
                            paymentSystem: t.Optional(t.String({ description: 'Payment system.' })),
                            referenceValue: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                              }),
                            ),
                            value: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'Value including interest, in case it applies. Displayed in cents.',
                              }),
                            ),
                          }),
                          { description: 'Information on each payment.' },
                        ),
                      ),
                      sharedTransaction: t.Optional(
                        t.Boolean({ description: 'Indicates whather transaction is shared.' }),
                      ),
                      transactionId: t.Optional(t.String({ description: 'Transaction ID.' })),
                    }),
                    { description: 'Information on each transaction pertinent to the order.' },
                  ),
                ),
              },
              { description: "Information on the order's payment." },
            ),
          ),
          ratesAndBenefitsData: t.Optional(
            t.Object(
              {
                rateAndBenefitsIdentifiers: t.Optional(
                  t.Array(t.String(), { description: 'List with rates and benefits identifiers.' }),
                ),
                teaser: t.Optional(
                  t.Array(t.String(), { description: 'List with rates and benefits teasers.' }),
                ),
              },
              { description: 'Information on rates and benefits that apply to the order.' },
            ),
          ),
          roundingError: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Rounding error.' }),
          ),
          salesAssociateId: t.Optional(
            t.String({ description: 'Sales Associate (Seller) identification code.' }),
          ),
          salesChannel: t.Optional(t.String({ description: 'Sales channel.' })),
          sellerOrderId: t.Optional(
            t.Union([t.String({ description: 'ID of the order in the seller.' }), t.Null()]),
          ),
          sellers: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ description: 'Seller ID.' })),
                logo: t.Optional(t.Union([t.String({ description: 'Seller logo.' }), t.Null()])),
                name: t.Optional(t.String({ description: 'Seller name.' })),
              }),
              { description: 'Information on each seller.' },
            ),
          ),
          shippingData: t.Optional(
            t.Object(
              {
                address: t.Optional(
                  t.Object(
                    {
                      addressId: t.Optional(t.String({ description: 'Address ID.' })),
                      addressType: t.Optional(
                        t.String({
                          description: 'Type of address. For example, `Residential` or `Pickup`.',
                        }),
                      ),
                      city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                      complement: t.Optional(
                        t.Union([
                          t.String({
                            description: 'Complement to the shipping address, in case it applies.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      country: t.Optional(
                        t.String({
                          description:
                            'Three letter ISO code of the country of the shipping address.',
                        }),
                      ),
                      geoCoordinates: t.Optional(
                        t.Array(t.Number(), {
                          description:
                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                        }),
                      ),
                      isDisposable: t.Optional(
                        t.Boolean({ description: 'Indicates whether address is disposable.' }),
                      ),
                      neighborhood: t.Optional(
                        t.String({ description: 'Neighborhood of the shipping address.' }),
                      ),
                      number: t.Optional(
                        t.String({
                          description:
                            'Number of the building, house or apartment in the shipping address.',
                        }),
                      ),
                      postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                      receiverName: t.Optional(
                        t.String({
                          description: 'Name of the person who is going to receive the order.',
                        }),
                      ),
                      reference: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      state: t.Optional(
                        t.String({ description: 'State of the shipping address.' }),
                      ),
                      street: t.Optional(
                        t.String({ description: 'Street of the shipping address.' }),
                      ),
                    },
                    { description: 'Address information.' },
                  ),
                ),
                availableAddresses: t.Optional(
                  t.Array(
                    t.Object({
                      addressId: t.Optional(t.String({ description: 'Address ID.' })),
                      addressType: t.Optional(
                        t.String({
                          description: 'Type of address. For example, `Residential` or `Pickup`.',
                        }),
                      ),
                      city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                      complement: t.Optional(
                        t.String({
                          description: 'Complement to the shipping address, in case it applies.',
                        }),
                      ),
                      country: t.Optional(
                        t.String({
                          description:
                            'Three letter ISO code of the country of the shipping address.',
                        }),
                      ),
                      geoCoordinates: t.Optional(
                        t.Array(t.Number(), {
                          description:
                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                        }),
                      ),
                      isDisposable: t.Optional(
                        t.Boolean({ description: 'Indicates whether address is disposable.' }),
                      ),
                      neighborhood: t.Optional(
                        t.String({ description: 'Neighborhood of the shipping address.' }),
                      ),
                      number: t.Optional(
                        t.String({
                          description:
                            'Number of the building, house or apartment in the shipping address.',
                        }),
                      ),
                      postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                      receiverName: t.Optional(
                        t.String({
                          description: 'Name of the person who is going to receive the order.',
                        }),
                      ),
                      reference: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      state: t.Optional(
                        t.String({ description: 'State of the shipping address.' }),
                      ),
                      street: t.Optional(
                        t.String({ description: 'Street of the shipping address.' }),
                      ),
                    }),
                    {
                      description:
                        'Array with information on the available addresses for the order.',
                    },
                  ),
                ),
                logisticsInfo: t.Optional(
                  t.Array(
                    t.Object({
                      addressId: t.Optional(t.String({ description: 'Address ID.' })),
                      deliveryChannels: t.Optional(
                        t.Array(
                          t.Object({
                            id: t.Optional(t.String({ description: 'Delivery channel ID.' })),
                          }),
                          { description: 'List of available delivery channels.' },
                        ),
                      ),
                      itemId: t.Optional(t.String({ description: 'Item ID.' })),
                      itemIndex: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Index corresponding to the position of the object in the `items` array.',
                        }),
                      ),
                      selectedDeliveryChannel: t.Optional(
                        t.String({ description: 'Delivery channel selected by the customer.' }),
                      ),
                      selectedSla: t.Optional(
                        t.String({ description: 'SLA selected by the customer.' }),
                      ),
                      shipsTo: t.Optional(
                        t.Array(t.String({ description: 'Three letter country code.' }), {
                          description: 'List of countries that the item may be shipped to.',
                        }),
                      ),
                      slas: t.Optional(
                        t.Array(
                          t.Object({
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
                                      t.Object(
                                        {
                                          addressType: t.Optional(
                                            t.String({
                                              description:
                                                'Type of address. For example, `Residential` or `Pickup`.',
                                            }),
                                          ),
                                          city: t.Optional(
                                            t.String({
                                              description: 'City of the shipping address.',
                                            }),
                                          ),
                                          complement: t.Optional(
                                            t.Union([
                                              t.String({
                                                description:
                                                  'Complement to the shipping address, in case it applies.',
                                              }),
                                              t.Null(),
                                            ]),
                                          ),
                                          country: t.Optional(
                                            t.String({
                                              description:
                                                'Three letter ISO code of the country of the shipping address.',
                                            }),
                                          ),
                                          geoCoordinates: t.Optional(
                                            t.Array(t.Number(), {
                                              description:
                                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                            }),
                                          ),
                                          neighborhood: t.Optional(
                                            t.String({
                                              description: 'Neighborhood of the shipping address.',
                                            }),
                                          ),
                                          number: t.Optional(
                                            t.String({
                                              description:
                                                'Number of the building, house or apartment in the shipping address.',
                                            }),
                                          ),
                                          postalCode: t.Optional(
                                            t.String({ description: 'Postal code.' }),
                                          ),
                                          reference: t.Optional(
                                            t.Union([
                                              t.String({
                                                description:
                                                  'Complement that might help locate the shipping address more precisely in case of delivery.',
                                              }),
                                              t.Null(),
                                            ]),
                                          ),
                                          state: t.Optional(
                                            t.String({
                                              description: 'State of the shipping address.',
                                            }),
                                          ),
                                          street: t.Optional(
                                            t.String({
                                              description: 'Street of the shipping address.',
                                            }),
                                          ),
                                        },
                                        { description: 'Address information.' },
                                      ),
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
                                  'Shipping estimate. For instance, Three business days will be represented `3bd`.',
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
                                  'Transit time. For instance, "three business days" is represented `3bd`.',
                              }),
                            ),
                          }),
                          { description: 'Information on available SLAs.' },
                        ),
                      ),
                    }),
                    {
                      description:
                        'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
                    },
                  ),
                ),
                selectedAddresses: t.Optional(
                  t.Array(
                    t.Object({
                      addressId: t.Optional(t.String({ description: 'Address ID.' })),
                      addressType: t.Optional(
                        t.String({
                          description: 'Type of address. For example, `Residential` or `Pickup`.',
                        }),
                      ),
                      city: t.Optional(t.String({ description: 'City of the shipping address.' })),
                      complement: t.Optional(
                        t.String({
                          description: 'Complement to the shipping address, in case it applies.',
                        }),
                      ),
                      country: t.Optional(
                        t.String({
                          description:
                            'Three letter ISO code of the country of the shipping address.',
                        }),
                      ),
                      geoCoordinates: t.Optional(
                        t.Array(t.Number(), {
                          description:
                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                        }),
                      ),
                      isDisposable: t.Optional(
                        t.Boolean({ description: 'Indicates whether address is disposable.' }),
                      ),
                      neighborhood: t.Optional(
                        t.String({ description: 'Neighborhood of the shipping address.' }),
                      ),
                      number: t.Optional(
                        t.String({
                          description:
                            'Number of the building, house or apartment in the shipping address.',
                        }),
                      ),
                      postalCode: t.Optional(t.String({ description: 'Postal code.' })),
                      receiverName: t.Optional(
                        t.String({
                          description: 'Name of the person who is going to receive the order.',
                        }),
                      ),
                      reference: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      state: t.Optional(
                        t.String({ description: 'State of the shipping address.' }),
                      ),
                      street: t.Optional(
                        t.String({ description: 'Street of the shipping address.' }),
                      ),
                    }),
                    {
                      description:
                        'Array with information on the selected addresses for the order.',
                    },
                  ),
                ),
              },
              { description: 'Shipping information pertinent to the order.' },
            ),
          ),
          state: t.Optional(t.Union([t.String({ description: 'State.' }), t.Null()])),
          storeId: t.Optional(t.Union([t.String({ description: 'Store ID.' }), t.Null()])),
          timeZoneCreationDate: t.Optional(t.String({ description: 'Time zone creation date.' })),
          timeZoneLastChange: t.Optional(t.String({ description: 'Time zone last change.' })),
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
          userType: t.Optional(t.String({ description: 'User type.' })),
          value: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Value of the order.' }),
          ),
        }),
        { description: 'Information on each of the orders created.' },
      ),
    ),
    transactionData: t.Optional(
      t.Object(
        {
          gatewayCallbackTemplatePath: t.Optional(
            t.String({
              description:
                'Template of the gateway callback path, which may later be used to send information about the transaction.',
            }),
          ),
          merchantTransactions: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ description: 'ID of the seller.' })),
                merchantName: t.Optional(
                  t.String({ description: 'Name of the merchant responsible for the sale.' }),
                ),
                payments: t.Optional(
                  t.Array(
                    t.Object({
                      accountId: t.Optional(
                        t.Union([t.String({ description: 'Account ID.' }), t.Null()]),
                      ),
                      bin: t.Optional(
                        t.Union([t.String({ description: 'Payment bin.' }), t.Null()]),
                      ),
                      giftCardId: t.Optional(
                        t.Union([t.String({ description: 'Gift card ID.' }), t.Null()]),
                      ),
                      giftCardProvider: t.Optional(
                        t.Union([t.String({ description: 'Gift card provider.' }), t.Null()]),
                      ),
                      giftCardRedemptionCode: t.Optional(
                        t.Union([
                          t.String({ description: 'Gift card redemption code.' }),
                          t.Null(),
                        ]),
                      ),
                      paymentSystem: t.Optional(t.String({ description: 'Payment system.' })),
                      referenceValue: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Reference value over which interests may be applied.',
                        }),
                      ),
                      tokenId: t.Optional(
                        t.Union([t.String({ description: 'Token ID.' }), t.Null()]),
                      ),
                      value: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Total value to be paid in this payment.',
                        }),
                      ),
                    }),
                    { description: 'Information on each payment pertinent to the transaction.' },
                  ),
                ),
                transactionId: t.Optional(
                  t.String({ description: 'ID of the transaction in the platform.' }),
                ),
              }),
              { description: 'Information on each merchant transaction.' },
            ),
          ),
          receiverUri: t.Optional(t.String({ description: 'Receiver URI.' })),
        },
        { description: 'Information on each transaction pertinent to the order placed.' },
      ),
    ),
  }),
  ListPickupPpointsByLocationQuery: t.Object({
    geoCoordinates: t.Optional(
      t.Array(t.Number({ example: -47.924747467041016 }), {
        default: [-47.924747467041016, -15.832582473754883],
      }),
    ),
    postalCode: t.Optional(t.String({ default: '1234000' })),
    countryCode: t.Optional(t.String({ default: 'BRA' })),
  }),
  ListPickupPpointsByLocationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetAddressByPostalCodeParams: t.Object({
    countryCode: t.String({ default: 'BRA' }),
    postalCode: t.String({ default: '1234000' }),
  }),
  GetAddressByPostalCodeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetClientProfileByEmailQuery: t.Object({
    email: t.String({ default: 'clark.kent@examplemail.com' }),
  }),
  GetClientProfileByEmailHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetClientProfileByEmailResponse200: t.Object({
    availableAccounts: t.Optional(t.Array(t.String(), { description: 'Available accounts.' })),
    availableAddresses: t.Optional(
      t.Array(
        t.Object({
          addressId: t.Optional(t.String({ description: 'Address ID.' })),
          addressType: t.Optional(t.String({ description: 'Address type.' })),
          city: t.Optional(t.String({ description: 'City of the address.' })),
          complement: t.Optional(
            t.Union([t.String({ description: 'Complement to the address.' }), t.Null()]),
          ),
          country: t.Optional(
            t.String({ description: 'Country of the address. ISO three-letter code.' }),
          ),
          geoCoordinates: t.Optional(
            t.Array(t.Number(), {
              description:
                'Array containing two floats with geocoordinates, first longitude, then latitude.',
            }),
          ),
          isDisposable: t.Optional(
            t.Boolean({ description: 'Indicates whether address is disposable.' }),
          ),
          neighborhood: t.Optional(t.String({ description: 'Neighborhood of the address.' })),
          number: t.Optional(t.String({ description: 'Number of the address.' })),
          receiverName: t.Optional(t.String({ description: 'Name of the receiver.' })),
          reference: t.Optional(
            t.Union([
              t.String({ description: 'Reference that may help in the location of the address.' }),
              t.Null(),
            ]),
          ),
          state: t.Optional(t.String({ description: 'State of the address.' })),
          street: t.Optional(t.String({ description: 'Street of the address.' })),
        }),
        { description: 'Information on each available address.' },
      ),
    ),
    isComplete: t.Optional(
      t.Boolean({ description: 'Indicates whether customer profile is complete.' }),
    ),
    profileProvider: t.Optional(t.String({ description: 'Profile provider.' })),
    userProfile: t.Optional(
      t.Object(
        {
          corporateDocument: t.Optional(
            t.Union([t.String({ description: 'Document. Used for corporate clients.' }), t.Null()]),
          ),
          corporateName: t.Optional(
            t.Union([
              t.String({ description: 'Name of the company. Used for corporate clients.' }),
              t.Null(),
            ]),
          ),
          corporatePhone: t.Optional(
            t.Union([
              t.String({ description: 'Telephone number. Used for corporate clients.' }),
              t.Null(),
            ]),
          ),
          customerClass: t.Optional(
            t.Union([t.String({ description: 'Customer class.' }), t.Null()]),
          ),
          document: t.Optional(t.String({ description: 'Document.' })),
          documentType: t.Optional(t.String({ description: 'Document type.' })),
          email: t.Optional(t.String({ description: 'Email address.' })),
          firstName: t.Optional(t.String({ description: 'First name.' })),
          isCorporate: t.Optional(
            t.Boolean({ description: 'Indicates whether client is corporate.', default: false }),
          ),
          lastName: t.Optional(t.String({ description: 'Last name.' })),
          phone: t.Optional(t.String({ description: 'Telephone number.' })),
          profileCompleteOnLoading: t.Optional(
            t.Union([t.String({ description: 'Profile complete when loading.' }), t.Null()]),
          ),
          profileErrorOnLoading: t.Optional(
            t.Union([t.String({ description: 'Profile error when loading.' }), t.Null()]),
          ),
          stateInscription: t.Optional(
            t.Union([
              t.String({ description: 'State inscription. Used for corporate clients.' }),
              t.Null(),
            ]),
          ),
          tradeName: t.Optional(
            t.Union([
              t.String({ description: 'Trade name. Used for corporate clients.' }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Customer profile information.' },
      ),
    ),
    userProfileId: t.Optional(
      t.String({ description: 'Unique ID associated with the customer profile.' }),
    ),
  }),
  GetSellersByRegionParams: t.Object({
    regionId: t.String({ example: 'v2.1BB18CE648B5111D0933734ED83EC783' }),
  }),
  GetSellersByRegionQuery: t.Object({
    country: t.String({ default: 'BRA' }),
    postalCode: t.Optional(t.String({ default: '1234000' })),
    geoCoordinates: t.Optional(
      t.Array(t.Number({ example: -47.924747467041016 }), {
        default: [-47.924747467041016, -15.832582473754883],
      }),
    ),
  }),
  GetSellersByRegionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetSellersByRegionResponse200: t.Object({
    id: t.Optional(t.String({ description: 'Region ID.' })),
    sellers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Seller ID.' })),
          logo: t.Optional(t.Union([t.String({ description: 'Seller logo.' }), t.Null()])),
          name: t.Optional(t.String({ description: 'Seller name.' })),
        }),
        { description: 'Array with information on each seller retrieved for the given region.' },
      ),
    ),
  }),
  GetorderFormconfigurationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetorderFormconfigurationResponse200: t.Unknown(),
  UpdateorderFormconfigurationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetWindowToChangeSellerHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateWindowToChangeSellerHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
