import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ItemSchema = type({
  id: type('string').describe('The SKU ID.'),
  quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The quantity of items of this specific SKU in the cart to be simulated.',
  ),
  seller: type('string').describe(
    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
  ),
})

export type Item = typeof ItemSchema.infer

export const OrderFormSimulationRequestSchema = type({
  country: 'string',
  items: type(ItemSchema)
    .array()
    .describe('Array containing information about the SKUs inside the cart to be simulated.'),
})

export type OrderFormSimulationRequest = typeof OrderFormSimulationRequestSchema.infer

export const PaymentConfigurationSchema = type({
  'allowInstallmentsMerge?': type('boolean').describe(
    "By default (when `false`), on a multi-seller purchase is on the run, a simple intersection with installments options configured by every seller will be available. When `true`, this option allows a more complex but flexible installment option, since it considers max installments of every seller configuration, even if those don't match. Installment values ​​may not be equal in this case.",
  ),
  requiresAuthenticationForPreAuthorizedPaymentOption: type('boolean').describe(
    'Determines whether pre-authorized payments require authentication',
  ),
}).describe('Payment Configuration object')

export type PaymentConfiguration = typeof PaymentConfigurationSchema.infer

export const PriceChangeRequestSchema = type({
  price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The new price of the item.',
  ),
})

export type PriceChangeRequest = typeof PriceChangeRequestSchema.infer

export const SetsinglecustomfieldvalueRequestSchema = type({
  value: type('string').describe('The value you want to set to the specified field.'),
})

export type SetsinglecustomfieldvalueRequest = typeof SetsinglecustomfieldvalueRequestSchema.infer

export const UpdateorderFormconfigurationRequestSchema = type({
  allowManualPrice: type('boolean | null').describe(
    'Allows the editing of SKU prices right in the cart.',
  ),
  allowMultipleDeliveries: type('boolean | null').describe(
    'On the same purchase, allows the selection of items from multiple delivery channels.',
  ),
  apps: type(
    type(
      type({
        'fields?': type('string[]').describe('Array of fields available to the app.'),
        'id?': type('string').describe('App ID.'),
        'major?': type('number.integer').describe('App major version.'),
      }),
    ).array(),
  )
    .or('null')
    .describe('Array of objects containing Apps configuration information.'),
  decimalDigitsPrecision: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of price digits.'),
  'maskFirstPurchaseData?': type('boolean').describe(
    "Allows, on a first purchase, masking client's data. It could be useful when a shared cart is used and the client doesn't want to share its data.",
  ),
  'maxNumberOfWhiteLabelSellers?': type('number.integer').describe(
    'Allows the input of a limit of white label sellers involved on the cart.',
  ),
  minimumQuantityAccumulatedForItems: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Minimum SKU quantity by cart.'),
  minimumValueAccumulated: type('number.integer | null').describe('Minimum cart value.'),
  paymentConfiguration: PaymentConfigurationSchema,
  'paymentSystemToCheckFirstInstallment?': type('string').describe(
    "If you want to apply a first installment discount to a particular payment system, set this field to that payment system's ID. Learn more: [Configuring a discount for orders prepaid in full](https://help.vtex.com/en/tutorial/configurar-desconto-de-preco-a-vista--7Lfcj9Wb5dpYfA2gKkACIt).",
  ),
  'recaptchaValidation?': type('string').describe(
    'Configures reCAPTCHA validation for the account, defining in which situations the shopper will be prompted to validate a purchase with reCAPTCHA. Learn more about [reCAPTCHA validation for VTEX stores](https://help.vtex.com/tutorial/recaptcha-no-checkout--18Te3oDd7f4qcjKu9jhNzP)\n\r\n\rPossible values are:\n\r- `"never"`: no purchases are validated with reCAPTCHA.\n\r- `"always"`: every purchase is validated with reCAPTCHA.\n\r- `"vtexCriteria"`: only some purchases are validated with reCAPTCHA in order to minimize friction and improve shopping experience. VTEX’s algorithm determines which sessions are trustworthy and which should be validated with reCAPTCHA. This is the recommended option.',
  ),
  taxConfiguration: type(
    type({
      'appId?': type('string').describe('Custom data ID sent to the tax system.'),
      'authorizationHeader?': type('string | null').describe('Authorization header.'),
      'url?': type('string | null').describe('Endpoint URL.'),
    }),
  )
    .or('null')
    .describe('External tax service configuration.'),
})

export type UpdateorderFormconfigurationRequest =
  typeof UpdateorderFormconfigurationRequestSchema.infer

export const WaitingTimeSchema = type({
  waitingTime: type('number.integer').describe(
    'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
  ),
})

export type WaitingTime = typeof WaitingTimeSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiCheckoutPubGatewayCallbackOrderGroupHandler = defineHandler({
  param: { '~standard': type({ orderGroup: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'content-type': 'string', accept: 'string', cookie: 'string' })[
      '~standard'
    ],
  },
})

export const getApiCheckoutPubOrderFormHandler = defineHandler({
  query: {
    '~standard': type({
      'forceNewCart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCheckoutPubOrderFormOrderFormIdHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'refreshOutdatedData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataHandler =
  defineHandler({
    param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'locale?': type('string').describe(
          'Locale chosen by the shopper. Determines website language.',
        ),
        'optinNewsLetter?': type('boolean').describe(
          "Indicates whether the shopper opted in to receive the store's news letter.",
        ),
      })['~standard'],
    },
    response: { '~standard': type('unknown')['~standard'] },
  })

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataHandler =
  defineHandler({
    param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: {
      '~standard': type({
        'corporateDocument?': type('string').describe(
          'Corporate document, if the customer is a legal entity.',
        ),
        'corporateName?': type('string').describe(
          'Company name, if the customer is a legal entity.',
        ),
        'corporatePhone?': type('string').describe(
          'Corporate phone number, if the customer is a legal entity.',
        ),
        document: type('string').describe('Document number informed by the customer.'),
        documentType: type('string').describe('Type of the document informed by the customer.'),
        email: type('string').describe("Customer's email address."),
        firstName: type('string').describe("Customer's first name."),
        'isCorporate?': type('boolean').describe('`true` if the customer is a legal entity.'),
        lastName: type('string').describe("Customer's last name."),
        'phone?': type('string').describe("Customer's phone number."),
        'stateInscription?': type('string').describe(
          'State inscription, if the customer is a legal entity.',
        ),
        'tradeName?': type('string').describe('Trade name, if the customer is a legal entity.'),
      }).describe("Customer's profile information.")['~standard'],
    },
  })

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'coupon?': type('string').describe(
        'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
      ),
      'marketingTags?': type('string[]').describe('Marketing tags.'),
      'utmCampaign?': type('string').describe('UTM campaign'),
      'utmMedium?': type('string').describe('UTM medium.'),
      'utmSource?': type('string').describe('UTM source.'),
      'utmiCampaign?': type('string').describe('utmi_campaign (internal utm)'),
      'utmiPage?': type('string').describe('utmi_page (internal utm)'),
      'utmiPart?': type('string').describe('utmi_part (internal utm)'),
    })['~standard'],
  },
})

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataHandler =
  defineHandler({
    param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: {
      '~standard': type({
        salesAssociateData: type({
          'salesAssociateId?': type('string').describe(
            'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
          ),
        }).describe('Sales Associate information.'),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'salesAssociateId?': type('string').describe(
          'Sales Associate (Seller) identification code.',
        ),
      })['~standard'],
    },
  })

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'payments?': type(
        type({
          'group?': type('string').describe('Payment system group.'),
          'hasDefaultBillingAddress?': type('boolean').describe(
            'Indicates whether billing address for this payment is the default address.',
          ),
          'installments?': type('number.integer').describe('Selected number of installments.'),
          'installmentsInterestRate?': type('number').describe("Installments' interest rate."),
          'installmentsValue?': type('number.integer').describe('Value of the installments.'),
          'paymentSystem?': type('number.integer').describe('Payment system ID.'),
          'paymentSystemName?': type('string').describe('Payment system name.'),
          'referenceValue?': type('number.integer').describe(
            'Reference value used to calculate total order value with interest.',
          ),
          'value?': type('number.integer').describe('Total value assigned to this payment.'),
        }),
      )
        .array()
        .describe('Array with information on each payment chosen by the shopper.'),
    })['~standard'],
  },
})

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'clearAddressIfPostalCodeNotFound?': type('boolean').describe(
        'This field should be sent as `false` to prevent the address information from being filled in automatically based on the `postalCode` information.',
      ),
      'logisticsInfo?': type(
        type({
          'itemIndex?': type('number.integer').describe('Index of item in items array'),
          'selectedDeliveryChannel?': type('string').describe(
            'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
          ),
          'selectedSla?': type('string').describe(
            'Selected SLA. For example, `"normal"` or `"express"`.',
          ),
        }),
      )
        .array()
        .describe(
          'Array with logistics information on each item of the `items` array in the `orderForm`.',
        ),
      'selectedAddresses?': type(
        type({
          'addressType?': type('string').describe(
            'Type of address. For example, `Residential` or `Pickup`, among others.',
          ),
          'city?': type('string').describe('City of the shipping address.'),
          'complement?': type('string').describe(
            'Complement to the shipping address in case it applies.',
          ),
          'country?': type('string').describe(
            'Three letter ISO code of the country of the shipping address.',
          ),
          'geoCoordinates?': type('number[]').describe(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
          'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
          'number?': type('string').describe(
            'Number of the building, house or apartment in the shipping address.',
          ),
          'postalCode?': type('string').describe('Postal Code.'),
          'receiverName?': type('string').describe(
            'Name of the person who is going to receive the order.',
          ),
          'reference?': type('string').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          'state?': type('string').describe('State of the shipping address.'),
          'street?': type('string').describe('Street of the shipping address.'),
        }),
      )
        .array()
        .describe('List of objects with addresses information.'),
    })['~standard'],
  },
})

export const postApiCheckoutPubOrderFormOrderFormIdCouponsHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'text?': type('string').describe(
        'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'allowManualPrice?': type('boolean').describe('Permission to modify item price manually.'),
      'availableAccounts?': type('string[]').describe('Available accounts.'),
      'availableAddresses?': type(
        type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe('Address type.'),
          'city?': type('string').describe('City of the address.'),
          'complement?': type('string | null').describe('Complement to the address.'),
          'country?': type('string').describe('Country of the address. ISO three-letter code.'),
          'geoCoordinates?': type('number[]').describe(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
          'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
          'neighborhood?': type('string').describe('Neighborhood of the address.'),
          'number?': type('string').describe('Number of the address.'),
          'receiverName?': type('string').describe('Name of the receiver.'),
          'reference?': type('string | null').describe(
            'Reference that may help in the location of the address.',
          ),
          'state?': type('string').describe('State of the address.'),
          'street?': type('string').describe('Street of the address.'),
        }),
      )
        .array()
        .describe('Information on each available address.'),
      'canEditData?': type('boolean').describe('Data can be edited.'),
      'clientPreferencesData?': type({
        'locale?': type('string').describe("Client's locale. Examples: `pt-BR` and `en-US`."),
        'optinNewsLetter?': type('boolean').describe(
          '`true` if the client opted to receive newsletter from the store.',
        ),
      }).describe('Object containing preferences from the client who placed the order.'),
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
      'commercialConditionData?': type(type({}))
        .or('null')
        .describe('Object containing commercial condition information.'),
      'customData?': type(type({})).or('null').describe('Customer additional information.'),
      'giftRegistryData?': type(type({})).or('null').describe('Gift registry list information.'),
      'hooksData?': type(type({})).or('null').describe('Hooks information.'),
      'ignoreProfileData?': type('boolean').describe('Ignore customer profile data.'),
      'invoiceData?': type(type({}))
        .or('null')
        .describe("Object containing information pertinent to the order's invoice."),
      'isCheckedIn?': type('boolean').describe('Indicates whether order is checked in.'),
      'itemMetadata?': type({
        'items?': type(
          type({
            'detailUrl?': type('string').describe('Detail URL.'),
            'ean?': type('string | null').describe('European Article Number.'),
            'id?': type('string').describe('Item ID.'),
            'imageUrl?': type('string').describe('Image URL.'),
            'name?': type('string').describe('Product name.'),
            'productId?': type('string').describe('Product ID.'),
            'refId?': type('string').describe('Ref ID.'),
            'seller?': type('string').describe('Seller.'),
            'skuName?': type('string').describe('SKU name.'),
          }),
        )
          .array()
          .describe('List of objects containing metadata on each item in the order.'),
      }).describe('Item metadata.'),
      'items?': type(
        type({
          'additionalInfo?': type({
            'brandId?': type('string').describe('Brand ID.'),
            'brandName?': type('string').describe('Brand name.'),
            'dimension?': type('string | null').describe('Dimension.'),
            'offeringInfo?': type('string | null').describe('Offering information.'),
            'offeringType?': type('string | null').describe('Offering type.'),
            'offeringTypeId?': type('string | null').describe('Offering type ID.'),
          }).describe('Additional information.'),
          'attachments?': type('string[]').describe('Array containing information on attachments.'),
          'availability?': type('string').describe('Availability'),
          'bundleItems?': type(
            type({
              'id?': type('number.integer').describe('Service identifier.'),
              'name?': type('string').describe('Service name.'),
              'price?': type('number.integer').describe('Service price in cents.'),
              'type?': type('string').describe('Service type.'),
            }),
          )
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'detailUrl?': type('string').describe('Detail URL.'),
          'ean?': type('string | null').describe('European Article Number.'),
          'id?': type('string').describe('ID of the item.'),
          'imageUrl?': type('string').describe('Image URL.'),
          'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
          'listPrice?': type('number.integer').describe('List price in cents.'),
          'manualPrice?': type('number.integer | null').describe('Manual price in cents.'),
          'manualPriceAppliedBy?': type('string | null').describe(
            'User that applied the manual price, if that is the case.',
          ),
          'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
          'measurementUnit?': type('string').describe('Measurement unit'),
          'modalType?': type('string | null').describe('Modal type.'),
          'name?': type('string').describe('Product name.'),
          'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
          'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
          'preSaleDate?': type('string | null').describe('Presale date.'),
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
              'rawValue?': type('number.integer').describe('Price tag raw value.'),
              'value?': type('number.integer').describe('Price tag value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          'priceValidUntil?': type('string').describe('Price expiration date and time.'),
          'productCategories?': type({
            '{ID}?': type('string').describe(
              'Product category corresponding to the ID in the field key.',
            ),
          }).describe('Object, where each field is an ID from `productCategoryIds`.'),
          'productCategoryIds?': type('string').describe('Product category IDs.'),
          'productId?': type('string').describe('Product ID.'),
          'productRefId?': type('string').describe('Product Ref ID.'),
          'quantity?': type('number.integer').describe('Quantity.'),
          'refId?': type('string').describe('Ref ID.'),
          'rewardValue?': type('number.integer').describe('Reward value in cents.'),
          'seller?': type('string').describe('Seller.'),
          'sellerChain?': type(type('string').describe('Seller.'))
            .array()
            .describe(
              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            ),
          'sellingPrice?': type('number.integer').describe(
            'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
          ),
          'skuName?': type('string').describe('SKU name.'),
          'tax?': type('number.integer').describe('Tax value in cents.'),
          'uniqueId?': type('string').describe('Unique ID.'),
          'unitMultiplier?': type('number.integer').describe('Unit multiplier'),
        }),
      )
        .array()
        .describe('Information on each item in the order.'),
      'itemsOrdination?': type({
        'ascending?': type('boolean').describe('Indicates whether the ordering is ascending.'),
        'criteria?': type('string').describe('Criteria adopted to order the items in the list.'),
      }).describe(
        'Object containing information about the ordering of items within the orderForm.',
      ),
      'loggedIn?': type('boolean').describe('Indicates whether the user is logged into the store.'),
      'marketingData?': type({
        'coupon?': type('string').describe(
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        ),
        'utmCampaign?': type('string | null').describe('UTM campaign.'),
        'utmMedium?': type('string | null').describe('UTM medium.'),
        'utmSource?': type('string | null').describe('UTM source.'),
        'utmiCampaign?': type('string | null').describe('utmi_campaign (internal utm).'),
        'utmiPage?': type('string | null').describe('utmi_page (internal utm).'),
        'utmiPart?': type('string | null').describe('utmi_part (internal utm).'),
      }).describe(
        'Object containIng promotion data such as coupon tracking information and internal or external UTMs.',
      ),
      'messages?': type('unknown[]').describe(
        'Array containing an object for each message generated by our servers while processing the request.',
      ),
      'openTextField?': type('string | null').describe(
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
      ),
      'orderFormId?': type('string').describe(
        'ID of the orderForm corresponding to a specific cart.',
      ),
      'paymentData?': type({
        'giftCards?': type(
          type({
            'balance?': type('number.integer').describe('Gift card balance in cents.'),
            'id?': type('string').describe('Gift card ID.'),
            'inUse?': type('boolean').describe('Indicates whether gift card is in use.'),
            'isSpecialCard?': type('boolean').describe('Indicates whether gift card is special.'),
            'name?': type('string').describe('Gift card name.'),
            'redemptionCode?': type('string').describe('Gift card redemption code.'),
            'value?': type('number.integer').describe('Gift card value in cents.'),
          }),
        )
          .array()
          .describe('Gift card information, if it applies to the order.'),
        'transactions?': type(
          type({
            'isActive?': type('boolean').describe('Indicates whether transaction is active.'),
            'merchantName?': type('string').describe('Merchant name.'),
            'payments?': type(
              type({
                'accountId?': type('string').describe('Account ID.'),
                'bin?': type('string').describe('Bin.'),
                'installments?': type('number.integer').describe('Number of installments.'),
                'paymentSystem?': type('string').describe('Payment system.'),
                'referenceValue?': type('number.integer').describe(
                  'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                ),
                'value?': type('number.integer').describe(
                  'Value including interest, in case it applies. Displayed in cents.',
                ),
              }),
            )
              .array()
              .describe('Information on each payment.'),
            'sharedTransaction?': type('boolean').describe(
              'Indicates whather transaction is shared.',
            ),
            'transactionId?': type('string').describe('Transaction ID.'),
          }),
        )
          .array()
          .describe('Information on each transaction pertinent to the order.'),
      }).describe("Information on the order's payment."),
      'profileProvider?': type('string').describe('Profile provider.'),
      'ratesAndBenefitsData?': type({
        'rateAndBenefitsIdentifiers?': type('string[]').describe(
          'List with rates and benefits identifiers.',
        ),
        'teaser?': type('string[]').describe('List with rates and benefits teasers.'),
      }).describe('Information on rates and benefits that apply to the order.'),
      'salesChannel?': type('string').describe(
        'Attribute created by the seller, in their VTEX store configuration.',
      ),
      'selectableGifts?': type('unknown[]').describe(
        'Array containing the data of the item selected as a gift.',
      ),
      'sellers?': type(
        type({
          'id?': type('string').describe('Seller ID.'),
          'logo?': type('string | null').describe('Seller logo.'),
          'name?': type('string').describe('Seller name.'),
        }),
      )
        .array()
        .describe('Information on each seller.'),
      'shippingData?': type({
        'address?': type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe(
            'Type of address. For example, `Residential` or `Pickup`.',
          ),
          'city?': type('string').describe('City of the shipping address.'),
          'complement?': type('string | null').describe(
            'Complement to the shipping address, in case it applies.',
          ),
          'country?': type('string').describe(
            'Three letter ISO code of the country of the shipping address.',
          ),
          'geoCoordinates?': type('number[]').describe(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
          'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
          'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
          'number?': type('string').describe(
            'Number of the building, house or apartment in the shipping address.',
          ),
          'postalCode?': type('string').describe('Postal code.'),
          'receiverName?': type('string').describe(
            'Name of the person who is going to receive the order.',
          ),
          'reference?': type('string | null').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          'state?': type('string').describe('State of the shipping address.'),
          'street?': type('string').describe('Street of the shipping address.'),
        }).describe('Address information.'),
        'availableAddresses?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'addressType?': type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`.',
            ),
            'city?': type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address, in case it applies.',
            ),
            'country?': type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('number[]').describe(
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
            ),
            'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            'number?': type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            'postalCode?': type('string').describe('Postal code.'),
            'receiverName?': type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string | null').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            'state?': type('string').describe('State of the shipping address.'),
            'street?': type('string').describe('Street of the shipping address.'),
          }),
        )
          .array()
          .describe('Array with information on the available addresses for the order.'),
        'logisticsInfo?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'deliveryChannels?': type(
              type({ 'id?': type('string').describe('Delivery channel ID.') }),
            )
              .array()
              .describe('List of available delivery channels.'),
            'itemId?': type('string').describe('Item ID.'),
            'itemIndex?': type('number.integer').describe(
              'Index corresponding to the position of the object in the `items` array.',
            ),
            'selectedDeliveryChannel?': type('string').describe(
              'Delivery channel selected by the customer.',
            ),
            'selectedSla?': type('string').describe('SLA selected by the customer.'),
            'shipsTo?': type(type('string').describe('Three letter country code.'))
              .array()
              .describe('List of countries that the item may be shipped to.'),
            'slas?': type(
              type({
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
                'id?': type('string').describe('SLA ID.'),
                'listPrice?': type('number.integer').describe('List price in cents.'),
                'lockTTL?': type('string').describe('Estimate date of delivery.'),
                'name?': type('string').describe('SLA name.'),
                'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
                'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                'pickupStoreInfo?': type({
                  'additionalInfo?': type('string | null').describe('Additional information.'),
                  'address?': type(
                    type({
                      'addressType?': type('string').describe(
                        'Type of address. For example, `Residential` or `Pickup`.',
                      ),
                      'city?': type('string').describe('City of the shipping address.'),
                      'complement?': type('string | null').describe(
                        'Complement to the shipping address, in case it applies.',
                      ),
                      'country?': type('string').describe(
                        'Three letter ISO code of the country of the shipping address.',
                      ),
                      'geoCoordinates?': type('number[]').describe(
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      ),
                      'neighborhood?': type('string').describe(
                        'Neighborhood of the shipping address.',
                      ),
                      'number?': type('string').describe(
                        'Number of the building, house or apartment in the shipping address.',
                      ),
                      'postalCode?': type('string').describe('Postal code.'),
                      'reference?': type('string | null').describe(
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                      ),
                      'state?': type('string').describe('State of the shipping address.'),
                      'street?': type('string').describe('Street of the shipping address.'),
                    }),
                  )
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
                  'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                ),
                'shippingEstimateDate?': type('string | null').describe('Shipping estimate date.'),
                'tax?': type('number.integer').describe('Tax in cents.'),
                'transitTime?': type('string').describe(
                  'Transit time. For instance, "three business days" is represented `3bd`.',
                ),
              }),
            )
              .array()
              .describe('Information on available SLAs.'),
          }),
        )
          .array()
          .describe(
            'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
          ),
        'selectedAddresses?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'addressType?': type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`.',
            ),
            'city?': type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address, in case it applies.',
            ),
            'country?': type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('number[]').describe(
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
            ),
            'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            'number?': type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            'postalCode?': type('string').describe('Postal code.'),
            'receiverName?': type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string | null').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            'state?': type('string').describe('State of the shipping address.'),
            'street?': type('string').describe('Street of the shipping address.'),
          }),
        )
          .array()
          .describe('Array with information on the selected addresses for the order.'),
      }).describe('Shipping information pertinent to the order.'),
      'storeId?': type('string | null').describe('ID of the store.'),
      'storePreferencesData?': type({}).describe(
        "Object containing data from the store's configuration (stored in VTEX's License Manager).",
      ),
      'subscriptionData?': type(type({})).or('null').describe('Subscription information.'),
      'totalizers?': type('unknown[]').describe(
        'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
      ),
      'userProfileId?': type('string').describe('Unique ID associated with the customer profile.'),
      'userType?': type('string | null').describe('User type.'),
      'value?': type('number.integer').describe(
        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
      ),
    })['~standard'],
  },
})

export const putApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string', appId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type('unknown').describe(
      'Here you must add the pairs of Field Name and Field Value.',
    )['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const putApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameHandler =
  defineHandler({
    param: {
      '~standard': type({ orderFormId: 'string', appId: 'string', appFieldName: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    json: { '~standard': SetsinglecustomfieldvalueRequestSchema['~standard'] },
  })

export const deleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameHandler =
  defineHandler({
    param: {
      '~standard': type({ orderFormId: 'string', appId: 'string', appFieldName: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const getApiCheckoutPubOrderFormOrderFormIdInstallmentsHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      paymentSystem: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCheckoutPubOrderFormOrderFormIdItemsHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowedOutdatedData?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'orderItems?': type(
        type({
          id: type('string').describe('The ID of the SKU in VTEX platform.'),
          index: type('number.integer').describe('The position of the item in the array.'),
          'price?': type('number.integer').describe(
            'Price of the item in cents. Send this value in case you want to make a bulk price change.',
          ),
          quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The quantity of the item (SKU) in the cart.',
          ),
          seller: type('string').describe('The seller responsible for the SKU.'),
        }),
      )
        .array()
        .describe(
          'Array containing the cart items. Each object inside this array corresponds to a different item.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'allowManualPrice?': type('boolean').describe('Permission to modify item price manually.'),
      'availableAccounts?': type('string[]').describe('Available accounts.'),
      'availableAddresses?': type(
        type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe('Address type.'),
          'city?': type('string').describe('City of the address.'),
          'complement?': type('string | null').describe('Complement to the address.'),
          'country?': type('string').describe('Country of the address. ISO three-letter code.'),
          'geoCoordinates?': type('number[]').describe(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
          'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
          'neighborhood?': type('string').describe('Neighborhood of the address.'),
          'number?': type('string').describe('Number of the address.'),
          'receiverName?': type('string').describe('Name of the receiver.'),
          'reference?': type('string | null').describe(
            'Reference that may help in the location of the address.',
          ),
          'state?': type('string').describe('State of the address.'),
          'street?': type('string').describe('Street of the address.'),
        }),
      )
        .array()
        .describe('Information on each available address.'),
      'canEditData?': type('boolean').describe('Data can be edited.'),
      'clientPreferencesData?': type({
        'locale?': type('string').describe("Client's locale. Examples: `pt-BR` and `en-US`."),
        'optinNewsLetter?': type('boolean').describe(
          '`true` if the client opted to receive newsletter from the store.',
        ),
      }).describe('Object containing preferences from the client who placed the order.'),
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
      'commercialConditionData?': type(type({}))
        .or('null')
        .describe('Object containing commercial condition information.'),
      'customData?': type(type({})).or('null').describe('Customer additional information.'),
      'giftRegistryData?': type(type({})).or('null').describe('Gift registry list information.'),
      'hooksData?': type(type({})).or('null').describe('Hooks information.'),
      'ignoreProfileData?': type('boolean').describe('Ignore customer profile data.'),
      'invoiceData?': type(type({}))
        .or('null')
        .describe("Object containing information pertinent to the order's invoice."),
      'isCheckedIn?': type('boolean').describe('Indicates whether order is checked in.'),
      'itemMetadata?': type({
        'items?': type(
          type({
            'detailUrl?': type('string').describe('Detail URL.'),
            'ean?': type('string | null').describe('European Article Number.'),
            'id?': type('string').describe('Item ID.'),
            'imageUrl?': type('string').describe('Image URL.'),
            'name?': type('string').describe('Product name.'),
            'productId?': type('string').describe('Product ID.'),
            'refId?': type('string').describe('Ref ID.'),
            'seller?': type('string').describe('Seller.'),
            'skuName?': type('string').describe('SKU name.'),
          }),
        )
          .array()
          .describe('List of objects containing metadata on each item in the order.'),
      }).describe('Item metadata.'),
      'items?': type(
        type({
          'additionalInfo?': type({
            'brandId?': type('string').describe('Brand ID.'),
            'brandName?': type('string').describe('Brand name.'),
            'dimension?': type('string | null').describe('Dimension.'),
            'offeringInfo?': type('string | null').describe('Offering information.'),
            'offeringType?': type('string | null').describe('Offering type.'),
            'offeringTypeId?': type('string | null').describe('Offering type ID.'),
          }).describe('Additional information.'),
          'attachments?': type('string[]').describe('Array containing information on attachments.'),
          'availability?': type('string').describe('Availability.'),
          'bundleItems?': type(
            type({
              'id?': type('number.integer').describe('Service identifier.'),
              'name?': type('string').describe('Service name.'),
              'price?': type('number.integer').describe('Service price in cents.'),
              'type?': type('string').describe('Service type.'),
            }),
          )
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'detailUrl?': type('string').describe('Detail URL.'),
          'ean?': type('string | null').describe('European Article Number.'),
          'id?': type('string').describe('ID of the item.'),
          'imageUrl?': type('string').describe('Image URL.'),
          'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
          'listPrice?': type('number.integer').describe('List price in cents.'),
          'manualPrice?': type('number.integer | null').describe('Manual price in cents.'),
          'manualPriceAppliedBy?': type('string | null').describe(
            'User that applied the manual price, if that is the case.',
          ),
          'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
          'measurementUnit?': type('string').describe('Measurement unit.'),
          'modalType?': type('string | null').describe('Modal type.'),
          'name?': type('string').describe('Product name.'),
          'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
          'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
          'preSaleDate?': type('string | null').describe('Presale date.'),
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
              'rawValue?': type('number.integer').describe('Price tag raw value.'),
              'value?': type('number.integer').describe('Price tag value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          'priceValidUntil?': type('string').describe('Price expiration date and time.'),
          'productCategories?': type({
            '{ID}?': type('string').describe(
              'Product category corresponding to the ID in the field key.',
            ),
          }).describe('Object, where each field is an ID from `productCategoryIds`.'),
          'productCategoryIds?': type('string').describe('Product category IDs.'),
          'productId?': type('string').describe('Product ID.'),
          'productRefId?': type('string').describe('Product Ref ID.'),
          'quantity?': type('number.integer').describe('Quantity.'),
          'refId?': type('string').describe('Ref ID.'),
          'rewardValue?': type('number.integer').describe('Reward value in cents.'),
          'seller?': type('string').describe('Seller.'),
          'sellerChain?': type(type('string').describe('Seller.'))
            .array()
            .describe(
              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            ),
          'sellingPrice?': type('number.integer').describe(
            'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
          ),
          'skuName?': type('string').describe('SKU name.'),
          'tax?': type('number.integer').describe('Tax value in cents.'),
          'uniqueId?': type('string').describe('Unique ID.'),
          'unitMultiplier?': type('number.integer').describe('Unit multiplier.'),
        }),
      )
        .array()
        .describe('Information on each item in the order.'),
      'itemsOrdination?': type({
        'ascending?': type('boolean').describe('Indicates whether the ordering is ascending.'),
        'criteria?': type('string').describe('Criteria adopted to order the items in the list.'),
      }).describe(
        'Object containing information about the ordering of items within the orderForm.',
      ),
      'loggedIn?': type('boolean').describe('Indicates whether the user is logged into the store.'),
      'marketingData?': type({
        'coupon?': type('string').describe(
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        ),
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string | null').describe('utmi_campaign (internal utm).'),
        'utmiPage?': type('string | null').describe('utmi_page (internal utm).'),
        'utmiPart?': type('string | null').describe('utmi_part (internal utm).'),
      }).describe(
        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      ),
      'messages?': type('unknown[]').describe(
        'Array containing an object for each message generated by our servers while processing the request.',
      ),
      'openTextField?': type('string | null').describe(
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
      ),
      'orderFormId?': type('string').describe(
        'ID of the orderForm corresponding to a specific cart.',
      ),
      'paymentData?': type({
        'giftCards?': type(
          type({
            'balance?': type('number.integer').describe('Gift card balance in cents.'),
            'id?': type('string').describe('Gift card ID.'),
            'inUse?': type('boolean').describe('Indicates whether gift card is in use.'),
            'isSpecialCard?': type('boolean').describe('Indicates whether gift card is special.'),
            'name?': type('string').describe('Gift card name.'),
            'redemptionCode?': type('string').describe('Gift card redemption code.'),
            'value?': type('number.integer').describe('Gift card value in cents.'),
          }),
        )
          .array()
          .describe('Gift card information, if it applies to the order.'),
        'transactions?': type(
          type({
            'isActive?': type('boolean').describe('Indicates whether transaction is active.'),
            'merchantName?': type('string').describe('Merchant name.'),
            'payments?': type(
              type({
                'accountId?': type('string').describe('Account ID.'),
                'bin?': type('string').describe('Bin.'),
                'installments?': type('number.integer').describe('Number of installments.'),
                'paymentSystem?': type('string').describe('Payment system.'),
                'referenceValue?': type('number.integer').describe(
                  'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                ),
                'value?': type('number.integer').describe(
                  'Value including interest, in case it applies. Displayed in cents.',
                ),
              }),
            )
              .array()
              .describe('Information on each payment.'),
            'sharedTransaction?': type('boolean').describe(
              'Indicates whather transaction is shared.',
            ),
            'transactionId?': type('string').describe('Transaction ID.'),
          }),
        )
          .array()
          .describe('Information on each transaction pertinent to the order.'),
      }).describe("Information on the order's payment."),
      'profileProvider?': type('string').describe('Profile provider.'),
      'ratesAndBenefitsData?': type({
        'rateAndBenefitsIdentifiers?': type('string[]').describe(
          'List with rates and benefits identifiers.',
        ),
        'teaser?': type('string[]').describe('List with rates and benefits teasers.'),
      }).describe('Information on rates and benefits that apply to the order.'),
      'salesChannel?': type('string').describe(
        'Attribute created by the seller, in their VTEX store configuration.',
      ),
      'selectableGifts?': type('unknown[]').describe(
        'Array containing the data of the item selected as a gift.',
      ),
      'sellers?': type(
        type({
          'id?': type('string').describe('Seller ID.'),
          'logo?': type('string | null').describe('Seller logo.'),
          'name?': type('string').describe('Seller name.'),
        }),
      )
        .array()
        .describe('Information on each seller.'),
      'shippingData?': type({
        'address?': type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe(
            'Type of address. For example, `Residential` or `Pickup`.',
          ),
          'city?': type('string').describe('City of the shipping address.'),
          'complement?': type('string | null').describe(
            'Complement to the shipping address, in case it applies.',
          ),
          'country?': type('string').describe(
            'Three letter ISO code of the country of the shipping address.',
          ),
          'geoCoordinates?': type('number[]').describe(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
          'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
          'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
          'number?': type('string').describe(
            'Number of the building, house or apartment in the shipping address.',
          ),
          'postalCode?': type('string').describe('Postal code.'),
          'receiverName?': type('string').describe(
            'Name of the person who is going to receive the order.',
          ),
          'reference?': type('string | null').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          'state?': type('string').describe('State of the shipping address.'),
          'street?': type('string').describe('Street of the shipping address.'),
        }).describe('Address information.'),
        'availableAddresses?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'addressType?': type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`.',
            ),
            'city?': type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address, in case it applies.',
            ),
            'country?': type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('number[]').describe(
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
            ),
            'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            'number?': type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            'postalCode?': type('string').describe('Postal code.'),
            'receiverName?': type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string | null').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            'state?': type('string').describe('State of the shipping address.'),
            'street?': type('string').describe('Street of the shipping address.'),
          }),
        )
          .array()
          .describe('Array with information on the available addresses for the order.'),
        'logisticsInfo?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'deliveryChannels?': type(
              type({ 'id?': type('string').describe('Delivery channel ID.') }),
            )
              .array()
              .describe('List of available delivery channels.'),
            'itemId?': type('string').describe('Item ID.'),
            'itemIndex?': type('number.integer').describe(
              'Index corresponding to the position of the object in the `items` array.',
            ),
            'selectedDeliveryChannel?': type('string').describe(
              'Delivery channel selected by the customer.',
            ),
            'selectedSla?': type('string').describe('SLA selected by the customer.'),
            'shipsTo?': type(type('string').describe('Three letter country code.'))
              .array()
              .describe('List of countries that the item may be shipped to.'),
            'slas?': type(
              type({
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
                'id?': type('string').describe('SLA ID.'),
                'listPrice?': type('number.integer').describe('List price in cents.'),
                'lockTTL?': type('string').describe('Estimate date of delivery.'),
                'name?': type('string').describe('SLA name.'),
                'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
                'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                'pickupStoreInfo?': type({
                  'additionalInfo?': type('string | null').describe('Additional information.'),
                  'address?': type(
                    type({
                      'addressType?': type('string').describe(
                        'Type of address. For example, `Residential` or `Pickup`.',
                      ),
                      'city?': type('string').describe('City of the shipping address.'),
                      'complement?': type('string | null').describe(
                        'Complement to the shipping address, in case it applies.',
                      ),
                      'country?': type('string').describe(
                        'Three letter ISO code of the country of the shipping address.',
                      ),
                      'geoCoordinates?': type('number[]').describe(
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      ),
                      'neighborhood?': type('string').describe(
                        'Neighborhood of the shipping address.',
                      ),
                      'number?': type('string').describe(
                        'Number of the building, house or apartment in the shipping address.',
                      ),
                      'postalCode?': type('string').describe('Postal code.'),
                      'reference?': type('string | null').describe(
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                      ),
                      'state?': type('string').describe('State of the shipping address.'),
                      'street?': type('string').describe('Street of the shipping address.'),
                    }),
                  )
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
                  'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                ),
                'shippingEstimateDate?': type('string | null').describe('Shipping estimate date.'),
                'tax?': type('number.integer').describe('Tax in cents.'),
                'transitTime?': type('string').describe(
                  'Transit time. For instance, "three business days" is represented `3bd`.',
                ),
              }),
            )
              .array()
              .describe('Information on available SLAs.'),
          }),
        )
          .array()
          .describe(
            'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
          ),
        'selectedAddresses?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'addressType?': type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`.',
            ),
            'city?': type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address, in case it applies.',
            ),
            'country?': type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('number[]').describe(
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
            ),
            'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            'number?': type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            'postalCode?': type('string').describe('Postal code.'),
            'receiverName?': type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string | null').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            'state?': type('string').describe('State of the shipping address.'),
            'street?': type('string').describe('Street of the shipping address.'),
          }),
        )
          .array()
          .describe('Array with information on the selected addresses for the order.'),
      }).describe('Shipping information pertinent to the order.'),
      'storeId?': type('string | null').describe('ID of the store.'),
      'storePreferencesData?': type({}).describe(
        "Object containing data from the store's configuration (stored in VTEX's License Manager).",
      ),
      'subscriptionData?': type(type({})).or('null').describe('Subscription information.'),
      'totalizers?': type('unknown[]').describe(
        'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
      ),
      'userProfileId?': type('string').describe('Unique ID associated with the customer profile.'),
      'userType?': type('string | null').describe('User type.'),
      'value?': type('number.integer').describe(
        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
      ),
    })['~standard'],
  },
})

export const postApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type({}).describe('This object must be empty.')['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCheckoutPubOrderFormOrderFormIdItemsUpdateHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowedOutdatedData?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'orderItems?': type(
        type({
          index: type('number.integer').describe('The position of the item in the array.'),
          quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The quantity of the item in the cart.',
          ),
        }),
      )
        .array()
        .describe(
          'Array containing the cart items. Each object inside this array corresponds to a different item.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'allowManualPrice?': type('boolean').describe('Permission to modify item price manually.'),
      'availableAccounts?': type('string[]').describe('Available accounts.'),
      'availableAddresses?': type(
        type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe('Address type.'),
          'city?': type('string').describe('City of the address.'),
          'complement?': type('string | null').describe('Complement to the address.'),
          'country?': type('string').describe('Country of the address. ISO three-letter code.'),
          'geoCoordinates?': type('string[]').describe('List with the two geocoordinates.'),
          'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
          'neighborhood?': type('string').describe('Neighborhood of the address.'),
          'number?': type('string').describe('Number of the address.'),
          'receiverName?': type('string').describe('Name of the receiver.'),
          'reference?': type('string | null').describe(
            'Reference that may help in the location of the address.',
          ),
          'state?': type('string').describe('State of the address.'),
          'street?': type('string').describe('Street of the address.'),
        }),
      )
        .array()
        .describe('Information on each available address.'),
      'canEditData?': type('boolean').describe('Data can be edited.'),
      'clientPreferencesData?': type({
        'locale?': type('string').describe("Client's locale. Examples: `pt-BR` and `en-US`."),
        'optinNewsLetter?': type('boolean').describe(
          '`true` if the client opted to receive newsletter from the store.',
        ),
      }).describe('Object containing preferences from the client who placed the order.'),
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
      'commercialConditionData?': type(type({}))
        .or('null')
        .describe('Object containing commercial condition information.'),
      'customData?': type(type({})).or('null').describe('Customer additional information.'),
      'giftRegistryData?': type(type({})).or('null').describe('Gift registry list information.'),
      'hooksData?': type(type({})).or('null').describe('Hooks information.'),
      'ignoreProfileData?': type('boolean').describe('Ignore customer profile data.'),
      'invoiceData?': type(type({}))
        .or('null')
        .describe("Object containing information pertinent to the order's invoice."),
      'isCheckedIn?': type('boolean').describe('Indicates whether order is checked in.'),
      'itemMetadata?': type({
        'items?': type(
          type({
            'detailUrl?': type('string').describe('Detail URL.'),
            'ean?': type('string | null').describe('European Article Number.'),
            'id?': type('string').describe('Item ID.'),
            'imageUrl?': type('string').describe('Image URL.'),
            'name?': type('string').describe('Product name.'),
            'productId?': type('string').describe('Product ID.'),
            'refId?': type('string').describe('Ref ID.'),
            'seller?': type('string').describe('Seller.'),
            'skuName?': type('string').describe('SKU name.'),
          }),
        )
          .array()
          .describe('List of objects containing metadata on each item in the order.'),
      }).describe('Item metadata.'),
      'items?': type(
        type({
          'additionalInfo?': type({
            'brandId?': type('string').describe('Brand ID.'),
            'brandName?': type('string').describe('Brand name.'),
            'dimension?': type('string | null').describe('Dimension.'),
            'offeringInfo?': type('string | null').describe('Offering information.'),
            'offeringType?': type('string | null').describe('Offering type.'),
            'offeringTypeId?': type('string | null').describe('Offering type ID.'),
          }).describe('Additional information.'),
          'attachments?': type('string[]').describe('Array containing information on attachments.'),
          'availability?': type('string').describe('Availability.'),
          'bundleItems?': type(
            type({
              'id?': type('number.integer').describe('Service identifier.'),
              'name?': type('string').describe('Service name.'),
              'price?': type('number.integer').describe('Service price in cents.'),
              'type?': type('string').describe('Service type.'),
            }),
          )
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'detailUrl?': type('string').describe('Detail URL.'),
          'ean?': type('string | null').describe('European Article Number.'),
          'id?': type('string').describe('ID of the item.'),
          'imageUrl?': type('string').describe('Image URL.'),
          'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
          'listPrice?': type('number.integer').describe('List price in cents.'),
          'manualPrice?': type('number.integer | null').describe('Manual price in cents.'),
          'manualPriceAppliedBy?': type('string | null').describe(
            'User that applied the manual price, if that is the case.',
          ),
          'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
          'measurementUnit?': type('string').describe('Measurement unit.'),
          'modalType?': type('string | null').describe('Modal type.'),
          'name?': type('string').describe('Product name.'),
          'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
          'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
          'preSaleDate?': type('string | null').describe('Presale date.'),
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
              'rawValue?': type('number.integer').describe('Price tag raw value.'),
              'value?': type('number.integer').describe('Price tag value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          'priceValidUntil?': type('string').describe('Price expiration date and time.'),
          'productCategories?': type({
            '{ID}?': type('string').describe(
              'Product category corresponding to the ID in the field key.',
            ),
          }).describe('Object, where each field is an ID from `productCategoryIds`.'),
          'productCategoryIds?': type('string').describe('Product category IDs.'),
          'productId?': type('string').describe('Product ID.'),
          'productRefId?': type('string').describe('Product Ref ID.'),
          'quantity?': type('number.integer').describe('Quantity.'),
          'refId?': type('string').describe('Ref ID.'),
          'rewardValue?': type('number.integer').describe('Reward value in cents.'),
          'seller?': type('string').describe('Seller.'),
          'sellerChain?': type(type('string').describe('Seller.'))
            .array()
            .describe(
              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            ),
          'sellingPrice?': type('number.integer').describe(
            'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
          ),
          'skuName?': type('string').describe('SKU name.'),
          'tax?': type('number.integer').describe('Tax value in cents.'),
          'uniqueId?': type('string').describe('Unique ID.'),
          'unitMultiplier?': type('number.integer').describe('Unit multiplier.'),
        }),
      )
        .array()
        .describe('Information on each item in the order.'),
      'itemsOrdination?': type({
        'ascending?': type('boolean').describe('Indicates whether the ordering is ascending.'),
        'criteria?': type('string').describe('Criteria adopted to order the items in the list.'),
      }).describe(
        'Object containing information about the ordering of items within the `orderForm`.',
      ),
      'loggedIn?': type('boolean').describe('Indicates whether the user is logged into the store.'),
      'marketingData?': type({
        'coupon?': type('string').describe(
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        ),
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string | null').describe('utmi_campaign (internal utm).'),
        'utmiPage?': type('string | null').describe('utmi_page (internal utm).'),
        'utmiPart?': type('string | null').describe('utmi_part (internal utm).'),
      }).describe(
        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      ),
      'messages?': type('unknown[]').describe(
        'Array containing an object for each message generated by our servers while processing the request.',
      ),
      'openTextField?': type('string | null').describe(
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
      ),
      'orderFormId?': type('string').describe(
        'ID of the orderForm corresponding to a specific cart.',
      ),
      'paymentData?': type({
        'giftCards?': type(
          type({
            'balance?': type('number.integer').describe('Gift card balance in cents.'),
            'id?': type('string').describe('Gift card ID.'),
            'inUse?': type('boolean').describe('Indicates whether gift card is in use.'),
            'isSpecialCard?': type('boolean').describe('Indicates whether gift card is special.'),
            'name?': type('string').describe('Gift card name.'),
            'redemptionCode?': type('string').describe('Gift card redemption code.'),
            'value?': type('number.integer').describe('Gift card value in cents.'),
          }),
        )
          .array()
          .describe('Gift card information, if it applies to the order.'),
        'transactions?': type(
          type({
            'isActive?': type('boolean').describe('Indicates whether transaction is active.'),
            'merchantName?': type('string').describe('Merchant name.'),
            'payments?': type(
              type({
                'accountId?': type('string').describe('Account ID.'),
                'bin?': type('string').describe('Bin.'),
                'installments?': type('number.integer').describe('Number of installments.'),
                'paymentSystem?': type('string').describe('Payment system.'),
                'referenceValue?': type('number.integer').describe(
                  'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                ),
                'value?': type('number.integer').describe(
                  'Value including interest, in case it applies. Displayed in cents.',
                ),
              }),
            )
              .array()
              .describe('Information on each payment.'),
            'sharedTransaction?': type('boolean').describe(
              'Indicates whather transaction is shared.',
            ),
            'transactionId?': type('string').describe('Transaction ID.'),
          }),
        )
          .array()
          .describe('Information on each transaction pertinent to the order.'),
      }).describe("Information on the order's payment."),
      'profileProvider?': type('string').describe('Profile provider.'),
      'ratesAndBenefitsData?': type({
        'rateAndBenefitsIdentifiers?': type('string[]').describe(
          'List with rates and benefits identifiers.',
        ),
        'teaser?': type('string[]').describe('List with rates and benefits teasers.'),
      }).describe('Information on rates and benefits that apply to the order.'),
      'salesChannel?': type('string').describe(
        'Attribute created by the seller, in their VTEX store configuration.',
      ),
      'selectableGifts?': type('unknown[]').describe(
        'Array containing the data of the item selected as a gift.',
      ),
      'sellers?': type(
        type({
          'id?': type('string').describe('Seller ID.'),
          'logo?': type('string | null').describe('Seller logo.'),
          'name?': type('string').describe('Seller name.'),
        }),
      )
        .array()
        .describe('Information on each seller.'),
      'shippingData?': type({
        'address?': type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe(
            'Type of address. For example, `Residential` or `Pickup`.',
          ),
          'city?': type('string').describe('City of the shipping address.'),
          'complement?': type('string | null').describe(
            'Complement to the shipping address, in case it applies.',
          ),
          'country?': type('string').describe(
            'Three letter ISO code of the country of the shipping address.',
          ),
          'geoCoordinates?': type('string[]').describe(
            'Array with two strings with geocoordinates, first latitude, then longitude.',
          ),
          'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
          'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
          'number?': type('string').describe(
            'Number of the building, house or apartment in the shipping address.',
          ),
          'postalCode?': type('string').describe('Postal code.'),
          'receiverName?': type('string').describe(
            'Name of the person who is going to receive the order.',
          ),
          'reference?': type('string | null').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          'state?': type('string').describe('State of the shipping address.'),
          'street?': type('string').describe('Street of the shipping address.'),
        }).describe('Address information.'),
        'availableAddresses?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'addressType?': type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`.',
            ),
            'city?': type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address, in case it applies.',
            ),
            'country?': type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('string[]').describe(
              'Array with two strings with geocoordinates, first latitude, then longitude.',
            ),
            'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            'number?': type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            'postalCode?': type('string').describe('Postal code.'),
            'receiverName?': type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string | null').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            'state?': type('string').describe('State of the shipping address.'),
            'street?': type('string').describe('Street of the shipping address.'),
          }),
        )
          .array()
          .describe('Array with information on the available addresses for the order.'),
        'logisticsInfo?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'deliveryChannels?': type(
              type({ 'id?': type('string').describe('Delivery channel ID.') }),
            )
              .array()
              .describe('List of available delivery channels.'),
            'itemId?': type('string').describe('Item ID.'),
            'itemIndex?': type('number.integer').describe(
              'Index corresponding to the position of the object in the `items` array.',
            ),
            'selectedDeliveryChannel?': type('string').describe(
              'Delivery channel selected by the customer.',
            ),
            'selectedSla?': type('string').describe('SLA selected by the customer.'),
            'shipsTo?': type(type('string').describe('Three letter country code.'))
              .array()
              .describe('List of countries that the item may be shipped to.'),
            'slas?': type(
              type({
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
                'id?': type('string').describe('SLA ID.'),
                'listPrice?': type('number.integer').describe('List price in cents.'),
                'lockTTL?': type('string').describe('Estimate date of delivery.'),
                'name?': type('string').describe('SLA name.'),
                'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
                'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                'pickupStoreInfo?': type({
                  'additionalInfo?': type('string | null').describe('Additional information.'),
                  'address?': type(
                    type({
                      'addressType?': type('string').describe(
                        'Type of address. For example, `Residential` or `Pickup`.',
                      ),
                      'city?': type('string').describe('City of the shipping address.'),
                      'complement?': type('string | null').describe(
                        'Complement to the shipping address, in case it applies.',
                      ),
                      'country?': type('string').describe(
                        'Three letter ISO code of the country of the shipping address.',
                      ),
                      'geoCoordinates?': type('string[]').describe(
                        'Array with two strings with geocoordinates, first latitude, then longitude.',
                      ),
                      'neighborhood?': type('string').describe(
                        'Neighborhood of the shipping address.',
                      ),
                      'number?': type('string').describe(
                        'Number of the building, house or apartment in the shipping address.',
                      ),
                      'postalCode?': type('string').describe('Postal code.'),
                      'reference?': type('string | null').describe(
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                      ),
                      'state?': type('string').describe('State of the shipping address.'),
                      'street?': type('string').describe('Street of the shipping address.'),
                    }),
                  )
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
                'shippingEstimateDate?': type('string | null').describe('Shipping estimate date.'),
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
            'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
          ),
        'selectedAddresses?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'addressType?': type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`.',
            ),
            'city?': type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address, in case it applies.',
            ),
            'country?': type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('string[]').describe(
              'Array with two strings with geocoordinates, first latitude, then longitude.',
            ),
            'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            'number?': type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            'postalCode?': type('string').describe('Postal code.'),
            'receiverName?': type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string | null').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            'state?': type('string').describe('State of the shipping address.'),
            'street?': type('string').describe('Street of the shipping address.'),
          }),
        )
          .array()
          .describe('Array with information on the selected addresses for the order.'),
      }).describe('Shipping information pertinent to the order.'),
      'storeId?': type('string | null').describe('ID of the store.'),
      'storePreferencesData?': type({}).describe(
        "Object containing data from the store's configuration (stored in VTEX's License Manager).",
      ),
      'subscriptionData?': type(type({})).or('null').describe('Subscription information.'),
      'totalizers?': type('unknown[]').describe(
        'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
      ),
      'userProfileId?': type('string').describe('Unique ID associated with the customer profile.'),
      'userType?': type('string | null').describe('User type.'),
      'value?': type('number.integer').describe(
        'Total value of the order without separating cents. For example, $24.99 is represented as `2499`.',
      ),
    })['~standard'],
  },
})

export const putApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string', itemIndex: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': PriceChangeRequestSchema['~standard'] },
})

export const postApiCheckoutPubOrderFormOrderFormIdMessagesClearHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type({}).describe('This object must be empty.')['~standard'] },
  response: {
    '~standard': type({
      'allowManualPrice?': type('boolean').describe('Permission to modify item price manually.'),
      'availableAccounts?': type('string[]').describe('Available accounts.'),
      'availableAddresses?': type(
        type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe('Address type.'),
          'city?': type('string').describe('City of the address.'),
          'complement?': type('string | null').describe('Complement to the address.'),
          'country?': type('string').describe('Country of the address. ISO three-letter code.'),
          'geoCoordinates?': type('number[]').describe(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
          'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
          'neighborhood?': type('string').describe('Neighborhood of the address.'),
          'number?': type('string').describe('Number of the address.'),
          'receiverName?': type('string').describe('Name of the receiver.'),
          'reference?': type('string | null').describe(
            'Reference that may help in the location of the address.',
          ),
          'state?': type('string').describe('State of the address.'),
          'street?': type('string').describe('Street of the address.'),
        }),
      )
        .array()
        .describe('Information on each available address.'),
      'canEditData?': type('boolean').describe('Data can be edited.'),
      'clientPreferencesData?': type({
        'locale?': type('string').describe("Client's locale. Examples: `pt-BR` and `en-US`."),
        'optinNewsLetter?': type('boolean').describe(
          '`true` if the client opted to receive newsletter from the store.',
        ),
      }).describe('Object containing preferences from the client who placed the order.'),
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
      'commercialConditionData?': type(type({}))
        .or('null')
        .describe('Object containing commercial condition information.'),
      'customData?': type(type({})).or('null').describe('Customer additional information.'),
      'giftRegistryData?': type(type({})).or('null').describe('Gift registry list information.'),
      'hooksData?': type(type({})).or('null').describe('Hooks information.'),
      'ignoreProfileData?': type('boolean').describe('Ignore customer profile data.'),
      'invoiceData?': type(type({}))
        .or('null')
        .describe("Object containing information pertinent to the order's invoice."),
      'isCheckedIn?': type('boolean').describe('Indicates whether order is checked in.'),
      'itemMetadata?': type({
        'items?': type(
          type({
            'detailUrl?': type('string').describe('Detail URL.'),
            'ean?': type('string | null').describe('European Article Number.'),
            'id?': type('string').describe('Item ID.'),
            'imageUrl?': type('string').describe('Image URL.'),
            'name?': type('string').describe('Product name.'),
            'productId?': type('string').describe('Product ID.'),
            'refId?': type('string').describe('Ref ID.'),
            'seller?': type('string').describe('Seller.'),
            'skuName?': type('string').describe('SKU name.'),
          }),
        )
          .array()
          .describe('List of objects containing metadata on each item in the order.'),
      }).describe('Item metadata.'),
      'items?': type(
        type({
          'additionalInfo?': type({
            'brandId?': type('string').describe('Brand ID.'),
            'brandName?': type('string').describe('Brand name.'),
            'dimension?': type('string | null').describe('Dimension.'),
            'offeringInfo?': type('string | null').describe('Offering information.'),
            'offeringType?': type('string | null').describe('Offering type.'),
            'offeringTypeId?': type('string | null').describe('Offering type ID.'),
          }).describe('Additional information.'),
          'attachments?': type('string[]').describe('Array containing information on attachments.'),
          'availability?': type('string').describe('Availability.'),
          'bundleItems?': type(
            type({
              'id?': type('number.integer').describe('Service identifier.'),
              'name?': type('string').describe('Service name.'),
              'price?': type('number.integer').describe('Service price in cents.'),
              'type?': type('string').describe('Service type.'),
            }),
          )
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'detailUrl?': type('string').describe('Detail URL.'),
          'ean?': type('string | null').describe('European Article Number.'),
          'id?': type('string').describe('ID of the item.'),
          'imageUrl?': type('string').describe('Image URL.'),
          'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
          'listPrice?': type('number.integer').describe('List price in cents.'),
          'manualPrice?': type('number.integer | null').describe('Manual price in cents.'),
          'manualPriceAppliedBy?': type('string | null').describe(
            'User that applied the manual price, if that is the case.',
          ),
          'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
          'measurementUnit?': type('string').describe('Measurement unit.'),
          'modalType?': type('string | null').describe('Modal type.'),
          'name?': type('string').describe('Product name.'),
          'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
          'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
          'preSaleDate?': type('string | null').describe('Presale date.'),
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
              'rawValue?': type('number.integer').describe('Price tag raw value.'),
              'value?': type('number.integer').describe('Price tag value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          'priceValidUntil?': type('string').describe('Price expiration date and time.'),
          'productCategories?': type({
            '{ID}?': type('string').describe(
              'Product category corresponding to the ID in the field key.',
            ),
          }).describe('Object, where each field is an ID from `productCategoryIds`.'),
          'productCategoryIds?': type('string').describe('Product category IDs.'),
          'productId?': type('string').describe('Product ID.'),
          'productRefId?': type('string').describe('Product Ref ID.'),
          'quantity?': type('number.integer').describe('Quantity.'),
          'refId?': type('string').describe('Ref ID.'),
          'rewardValue?': type('number.integer').describe('Reward value in cents.'),
          'seller?': type('string').describe('Seller.'),
          'sellerChain?': type(type('string').describe('Seller.'))
            .array()
            .describe(
              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            ),
          'sellingPrice?': type('number.integer').describe(
            'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
          ),
          'skuName?': type('string').describe('SKU name.'),
          'tax?': type('number.integer').describe('Tax value in cents.'),
          'uniqueId?': type('string').describe('Unique ID.'),
          'unitMultiplier?': type('number.integer').describe('Unit multiplier.'),
        }),
      )
        .array()
        .describe('Information on each item in the order.'),
      'itemsOrdination?': type({
        'ascending?': type('boolean').describe('Indicates whether the ordering is ascending.'),
        'criteria?': type('string').describe('Criteria adopted to order the items in the list.'),
      }).describe(
        'Object containing information about the ordering of items within the orderForm.',
      ),
      'loggedIn?': type('boolean').describe('Indicates whether the user is logged into the store.'),
      'marketingData?': type({
        'coupon?': type('string').describe(
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        ),
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string | null').describe('utmi_campaign (internal utm).'),
        'utmiPage?': type('string | null').describe('utmi_page (internal utm)'),
        'utmiPart?': type('string | null').describe('utmi_part (internal utm).'),
      }).describe(
        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      ),
      'messages?': type('unknown[]').describe(
        'Array containing an object for each message generated by our servers while processing the request.',
      ),
      'openTextField?': type('string | null').describe(
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
      ),
      'orderFormId?': type('string').describe(
        'ID of the orderForm corresponding to a specific cart.',
      ),
      'paymentData?': type({
        'giftCards?': type(
          type({
            'balance?': type('number.integer').describe('Gift card balance in cents.'),
            'id?': type('string').describe('Gift card ID.'),
            'inUse?': type('boolean').describe('Indicates whether gift card is in use.'),
            'isSpecialCard?': type('boolean').describe('Indicates whether gift card is special.'),
            'name?': type('string').describe('Gift card name.'),
            'redemptionCode?': type('string').describe('Gift card redemption code.'),
            'value?': type('number.integer').describe('Gift card value in cents.'),
          }),
        )
          .array()
          .describe('Gift card information, if it applies to the order.'),
        'transactions?': type(
          type({
            'isActive?': type('boolean').describe('Indicates whether transaction is active.'),
            'merchantName?': type('string').describe('Merchant name.'),
            'payments?': type(
              type({
                'accountId?': type('string').describe('Account ID.'),
                'bin?': type('string').describe('Bin.'),
                'installments?': type('number.integer').describe('Number of installments.'),
                'paymentSystem?': type('string').describe('Payment system.'),
                'referenceValue?': type('number.integer').describe(
                  'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                ),
                'value?': type('number.integer').describe(
                  'Value including interest, in case it applies. Displayed in cents.',
                ),
              }),
            )
              .array()
              .describe('Information on each payment.'),
            'sharedTransaction?': type('boolean').describe(
              'Indicates whather transaction is shared.',
            ),
            'transactionId?': type('string').describe('Transaction ID.'),
          }),
        )
          .array()
          .describe('Information on each transaction pertinent to the order.'),
      }).describe("Information on the order's payment."),
      'profileProvider?': type('string').describe('Profile provider.'),
      'ratesAndBenefitsData?': type({
        'rateAndBenefitsIdentifiers?': type('string[]').describe(
          'List with rates and benefits identifiers.',
        ),
        'teaser?': type('string[]').describe('List with rates and benefits teasers.'),
      }).describe('Information on rates and benefits that apply to the order.'),
      'salesChannel?': type('string').describe(
        'Attribute created by the seller, in their VTEX store configuration.',
      ),
      'selectableGifts?': type('unknown[]').describe(
        'Array containing the data of the item selected as a gift.',
      ),
      'sellers?': type(
        type({
          'id?': type('string').describe('Seller ID.'),
          'logo?': type('string | null').describe('Seller logo.'),
          'name?': type('string').describe('Seller name.'),
        }),
      )
        .array()
        .describe('Information on each seller.'),
      'shippingData?': type({
        'address?': type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe(
            'Type of address. For example, `Residential` or `Pickup`.',
          ),
          'city?': type('string').describe('City of the shipping address.'),
          'complement?': type('string | null').describe(
            'Complement to the shipping address, in case it applies.',
          ),
          'country?': type('string').describe(
            'Three letter ISO code of the country of the shipping address.',
          ),
          'geoCoordinates?': type('number[]').describe(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
          'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
          'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
          'number?': type('string').describe(
            'Number of the building, house or apartment in the shipping address.',
          ),
          'postalCode?': type('string').describe('Postal code.'),
          'receiverName?': type('string').describe(
            'Name of the person who is going to receive the order.',
          ),
          'reference?': type('string | null').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          'state?': type('string').describe('State of the shipping address.'),
          'street?': type('string').describe('Street of the shipping address.'),
        }).describe('Address information.'),
        'availableAddresses?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'addressType?': type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`.',
            ),
            'city?': type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address, in case it applies.',
            ),
            'country?': type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('number[]').describe(
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
            ),
            'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            'number?': type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            'postalCode?': type('string').describe('Postal code.'),
            'receiverName?': type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string | null').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            'state?': type('string').describe('State of the shipping address.'),
            'street?': type('string').describe('Street of the shipping address.'),
          }),
        )
          .array()
          .describe('Array with information on the available addresses for the order.'),
        'logisticsInfo?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'deliveryChannels?': type(
              type({ 'id?': type('string').describe('Delivery channel ID.') }),
            )
              .array()
              .describe('List of available delivery channels.'),
            'itemId?': type('string').describe('Item ID.'),
            'itemIndex?': type('number.integer').describe(
              'Index corresponding to the position of the object in the `items` array.',
            ),
            'selectedDeliveryChannel?': type('string').describe(
              'Delivery channel selected by the customer.',
            ),
            'selectedSla?': type('string').describe('SLA selected by the customer.'),
            'shipsTo?': type(type('string').describe('Three letter country code.'))
              .array()
              .describe('List of countries that the item may be shipped to.'),
            'slas?': type(
              type({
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
                'id?': type('string').describe('SLA ID.'),
                'listPrice?': type('number.integer').describe('List price in cents.'),
                'lockTTL?': type('string').describe('Estimate date of delivery.'),
                'name?': type('string').describe('SLA name.'),
                'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
                'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                'pickupStoreInfo?': type({
                  'additionalInfo?': type('string | null').describe('Additional information.'),
                  'address?': type(
                    type({
                      'addressType?': type('string').describe(
                        'Type of address. For example, `Residential` or `Pickup`.',
                      ),
                      'city?': type('string').describe('City of the shipping address.'),
                      'complement?': type('string | null').describe(
                        'Complement to the shipping address, in case it applies.',
                      ),
                      'country?': type('string').describe(
                        'Three letter ISO code of the country of the shipping address.',
                      ),
                      'geoCoordinates?': type('number[]').describe(
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      ),
                      'neighborhood?': type('string').describe(
                        'Neighborhood of the shipping address.',
                      ),
                      'number?': type('string').describe(
                        'Number of the building, house or apartment in the shipping address.',
                      ),
                      'postalCode?': type('string').describe('Postal code.'),
                      'reference?': type('string | null').describe(
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                      ),
                      'state?': type('string').describe('State of the shipping address.'),
                      'street?': type('string').describe('Street of the shipping address.'),
                    }),
                  )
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
                  'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                ),
                'shippingEstimateDate?': type('string | null').describe('Shipping estimate date.'),
                'tax?': type('number.integer').describe('Tax in cents.'),
                'transitTime?': type('string').describe(
                  'Transit time. For instance, "three business days" is represented `3bd`.',
                ),
              }),
            )
              .array()
              .describe('Information on available SLAs.'),
          }),
        )
          .array()
          .describe(
            'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
          ),
        'selectedAddresses?': type(
          type({
            'addressId?': type('string').describe('Address ID.'),
            'addressType?': type('string').describe(
              'Type of address. For example, `Residential` or `Pickup`.',
            ),
            'city?': type('string').describe('City of the shipping address.'),
            'complement?': type('string').describe(
              'Complement to the shipping address, in case it applies.',
            ),
            'country?': type('string').describe(
              'Three letter ISO code of the country of the shipping address.',
            ),
            'geoCoordinates?': type('number[]').describe(
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
            ),
            'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
            'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
            'number?': type('string').describe(
              'Number of the building, house or apartment in the shipping address.',
            ),
            'postalCode?': type('string').describe('Postal code.'),
            'receiverName?': type('string').describe(
              'Name of the person who is going to receive the order.',
            ),
            'reference?': type('string | null').describe(
              'Complement that might help locate the shipping address more precisely in case of delivery.',
            ),
            'state?': type('string').describe('State of the shipping address.'),
            'street?': type('string').describe('Street of the shipping address.'),
          }),
        )
          .array()
          .describe('Array with information on the selected addresses for the order.'),
      }).describe('Shipping information pertinent to the order.'),
      'storeId?': type('string | null').describe('ID of the store.'),
      'storePreferencesData?': type({}).describe(
        "Object containing data from the store's configuration (stored in VTEX's License Manager).",
      ),
      'subscriptionData?': type(type({})).or('null').describe('Subscription information.'),
      'totalizers?': type('unknown[]').describe(
        'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
      ),
      'userProfileId?': type('string').describe('Unique ID associated with the customer profile.'),
      'userType?': type('string | null').describe('User type.'),
      'value?': type('number.integer').describe(
        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
      ),
    })['~standard'],
  },
})

export const patchApiCheckoutPubOrderFormOrderFormIdProfileHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'ignoreProfileData?': type('boolean').describe(
        'Indicates whether profile data should be ignored.',
      ),
    })['~standard'],
  },
})

export const postApiCheckoutPubOrderFormOrderFormIdTransactionHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      interestValue: type('number.integer').describe(
        'Interest rate to be used in case it applies.',
      ),
      'optinNewsLetter?': type('boolean').describe(
        'True if the shopper opted to receive the newsletter.',
      ),
      referenceId: type('string').describe(
        'ID of the `orderForm` corresponding to the cart from which to place the order. This is the same as the `orderFormId` parameter.',
      ),
      referenceValue: type('number.integer').describe(
        'Reference value of the order for calculating interest if that is the case. Can be equal to the total value and does not separate cents. For example, $24.99 is represented `2499`.',
      ),
      'savePersonalData?': type('boolean').describe(
        "`true` if the shopper's data provided during checkout should be saved for future reference.",
      ),
      value: type('number.integer').describe(
        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postApiCheckoutPubOrderFormsSimulationHandler = defineHandler({
  query: {
    '~standard': type({
      'RnbBehavior?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sc?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'country?': type('string').describe(
        'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
      ),
      'geoCoordinates?': type('number[]').describe(
        'Array containing two floats with geocoordinates, first longitude, then latitude.',
      ),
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
      'postalCode?': type('string').describe('Postal code.'),
      id: 'unknown',
      quantity: 'unknown',
      seller: 'unknown',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'country?': type('string').describe(
        'Three letter ISO code of the country of the shipping address.',
      ),
      'items?': type(
        type({
          'availability?': type('string').describe('Availability.'),
          'id?': type('string').describe('ID of the item.'),
          'listPrice?': type('number.integer').describe('List price in cents.'),
          'measurementUnit?': type('string').describe('Measurement unit.'),
          'offerings?': type('unknown[]').describe('Array containing offering information.'),
          'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
          'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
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
          'quantity?': type('number.integer').describe('The quantity of the item the cart.'),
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
                  'composition?': type('string | null').describe('Composition information.'),
                  'id?': type('string').describe('Item ID.'),
                  'inputValues?': type({}).describe('Input values information.'),
                  'name?': type('string').describe('Item name.'),
                  'required?': type('boolean').describe('Indicates whether the item is required.'),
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
                      'lisPrice?': type('number.integer').describe('Delivery window list price.'),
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
                      'lisPrice?': type('number.integer').describe('Delivery window list price.'),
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
                    'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
                    'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                    'pickupStoreInfo?': type({
                      'additionalInfo?': type('string | null').describe('Additional information.'),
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
                'lisPrice?': type('number.integer').describe('Delivery window list price.'),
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
                'lisPrice?': type('number.integer').describe('Delivery window list price.'),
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
              'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
              'pickupPointId?': type('string | null').describe('Pickup point ID.'),
              'pickupStoreInfo?': type({
                'additionalInfo?': type('string | null').describe('Additional information.'),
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
              'shippingEstimateDate?': type('string | null').describe('Shipping estimate date.'),
              'tax?': type('number.integer').describe('Tax in cents.'),
              'transitTime?': type('string').describe(
                'Transit time. For instance, "three business days" is represented as `3bd`.',
              ),
            }),
          )
            .array()
            .describe('Information on available SLAs.'),
          'subscriptionData?': type(type({})).or('null').describe('Subscription information.'),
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
          'paymentSystem?': type('number.integer').describe('Payment system identification.'),
          'value?': type('number.integer').describe('Total value assigned to this payment.'),
        }).describe('Installment options information.'),
        'paymentSystems?': type(
          type({
            'availablePayments?': type('string | null').describe('Availability of payment.'),
            'description?': type('string').describe('Description.'),
            'displayDocument?': type('boolean').describe('Indicates whether a document is shown.'),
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
    })['~standard'],
  },
})

export const putApiCheckoutPubOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'sc?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      clientProfileData: type({
        'corporateDocument?': type('string').describe(
          'Corporate document, if the customer is a legal entity.',
        ),
        'corporateName?': type('string').describe(
          'Company name, if the customer is a legal entity.',
        ),
        'corporatePhone?': type('string').describe(
          'Corporate phone number, if the customer is a legal entity.',
        ),
        'document?': type('string').describe('Document number informed by the customer.'),
        'documentType?': type('string').describe('Type of the document informed by the customer.'),
        email: type('string').describe("Customer's email address."),
        'firstName?': type('string').describe("Customer's first name."),
        'isCorporate?': type('boolean').describe('`true` if the customer is a legal entity.'),
        'lastName?': type('string').describe("Customer's last name."),
        'phone?': type('string').describe("Customer's phone number."),
        'stateInscription?': type('string').describe(
          'State inscription, if the customer is a legal entity.',
        ),
        'tradeName?': type('string').describe('Trade name, if the customer is a legal entity.'),
      }).describe(
        "Customer's profile information. The `email` functions as a customer's ID.\n\r\n\rFor customers already in your database, sending only the email address is enough to register the order to the shopper’s existing account.\n\r\n\r> If the shopper exists in you database but is not logged in, sending other profile information along with the email will cause the platform to fail placing the order. This happens because this action is interpreted as an attempt to edit profile data, which is not possible unless the customer is logged in to the store.",
      ),
      items: type(
        type({
          'attachments?': type('string[]').describe('Array containing information on attachments.'),
          'bundleItems?': type(
            type({
              'id?': type('string').describe('Service identifier.'),
              'name?': type('string').describe('Service name.'),
              'price?': type('number.integer').describe(
                'Service price. The last two digits are the cents.',
              ),
              'type?': type('string').describe('Service type.'),
            }),
          )
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'commission?': type('number.integer').describe('Comission.'),
          'freightCommission?': type('number.integer').describe('Freight comission'),
          id: type('string').describe('The SKU ID.'),
          'isGift?': type('boolean').describe('Indicates whether the order is a gift.'),
          'itemAttachment?': type({
            'content?': type('string').describe(
              'Content referring to the customization requested by the customer.',
            ),
            'name?': type('string').describe('Attachment name.'),
          }).describe('Item attachment.'),
          'measurementUnit?': type('string').describe('SKU measurement unit.'),
          'price?': type('number.integer').describe(
            'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
          ),
          'priceTags?': type(
            type({
              'identifier?': type('string').describe('Price tag identifier.'),
              'isPercentual?': type('boolean').describe(
                '`true` if price tag value is applied through a percentage.',
              ),
              'name?': type('string').describe('Price tag name.'),
              'rawValue?': type('number.integer').describe('Price tag raw value.'),
              'value?': type('number.integer').describe('Price tag value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The quantity of items of this specific SKU in the cart to be simulated.',
          ),
          seller: type('string').describe(
            'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
          ),
          'unitMultiplier?': type('number.integer').describe('SKU unit multiplier.'),
        }),
      )
        .array()
        .describe("Array of objects containing information on each of the order's items."),
      'marketingData?': type({
        'coupon?': type('string').describe(
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        ),
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string').describe('utmi_campaign (internal utm)'),
        'utmiPage?': type('string').describe('utmi_page (internal utm)'),
        'utmiPart?': type('string').describe('utmi_part (internal utm)'),
      }),
      'openTextField?': type('string').describe(
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
      ),
      paymentData: type({
        'giftCardMessages?': type('unknown[]').describe('Array of gift card messages.'),
        'giftCards?': type(
          type({
            'balance?': type('number.integer').describe('Gift card balance.'),
            'id?': type('string').describe('Gift card ID.'),
            'inUse?': type('boolean').describe('Indicates whether gift card is in use.'),
            'isSpecialCard?': type('boolean').describe('Indicates whether gift card is special.'),
            'name?': type('string').describe('Gift card name.'),
            redemptionCode: type('string').describe('Gift card redemption code.'),
            value: type('number.integer').describe('Gift card value.'),
          }),
        )
          .array()
          .describe('Gift card information, if it applies to the order.'),
        'paymentSystems?': type(
          type({
            'description?': type('string').describe('Description.'),
            'groupName?': type('string').describe('Payment group name.'),
            'id?': type('number.integer').describe('Payment system ID.'),
            'isCustom?': type('boolean').describe('Indicates whether it is custom.'),
            'name?': type('string').describe('Payment system name.'),
            'requiresDocument?': type('boolean').describe(
              'Indicates whether a document is required.',
            ),
            'selected?': type('boolean').describe(
              'Indicates whether this payment system has been selected.',
            ),
            'stringId?': type('string').describe('String ID.'),
            'template?': type('string').describe('Template.'),
            'validator?': type({
              'cardCodeMask?': type('string').describe('Card code mask.'),
              'cardCodeRegex?': type('string').describe('Card code regular expression.'),
              'mask?': type('string').describe('Validator mask.'),
              'regex?': type('string').describe(''),
              'weights?': type('number.integer[]').describe('Weights.'),
            }).describe('Payment system validator.'),
          }),
        )
          .array()
          .describe('Information on payment systems.'),
        payments: type(
          type({
            'accountId?': type('string').describe('Account ID.'),
            'bin?': type('string').describe('Payment bin.'),
            installments: type('number.integer').describe('Number of installments.'),
            paymentSystem: type('string').describe('Payment system.'),
            referenceValue: type('number.integer').describe(
              'Reference value for calculating interest rates, in case it applies.',
            ),
            value: type('number.integer').describe('Value including interest, in case it applies.'),
          }).describe(''),
        )
          .array()
          .describe('Payment information.'),
        'updateStatus?': type('string').describe(
          'Indicates whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
        ),
      }).describe('Payment infomation.'),
      'salesAssociateData?': type({
        'salesAssociateId?': type('string').describe(
          'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
        ),
      }).describe('Sales Associate information.'),
      shippingData: type({
        'address?': type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe(
            'Type of address. For example, `Residential` or `Pickup`, among others.',
          ),
          'city?': type('string').describe('City of the shipping address.'),
          'complement?': type('string').describe(
            'Complement to the shipping address in case it applies.',
          ),
          'country?': type('string').describe(
            'Three letter ISO code of the country of the shipping address.',
          ),
          'geoCoordinates?': type('number[]').describe(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
          'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
          'number?': type('string').describe(
            'Number of the building, house or apartment in the shipping address.',
          ),
          'postalCode?': type('string').describe('Postal Code.'),
          'receiverName?': type('string').describe(
            'Name of the person who is going to receive the order.',
          ),
          'reference?': type('string').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          'state?': type('string').describe('State of the shipping address.'),
          'street?': type('string').describe('Street of the shipping address.'),
        }).describe(
          'Shipping address.\n\r\n\rFor customers already in your data base, it is enough to send this object only with an `addressId`, which you may obtain from a [Cart simulation request](https://developers.vtex.com/vtex-rest-api/reference/shopping-cart#cartsimulation), for example.',
        ),
        'logisticsInfo?': type(
          type({
            'deliveryWindow?': type({
              'endDateUtc?': type('string').describe('Delivery window ending day and time in UTC.'),
              'lisPrice?': type('number.integer').describe('Delivery window list price.'),
              'price?': type('number.integer').describe('Delivery window price.'),
              'startDateUtc?': type('string').describe(
                'Delivery window starting day and time in UTC.',
              ),
              'tax?': type('number.integer').describe('Delivery window tax.'),
            }).describe(
              'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
            ),
            itemIndex: type('number.integer').describe(
              'Index of the item in the `items` array, starting from 0.',
            ),
            'lockTTL?': type('string').describe('Logistics reservation waiting time.'),
            price: type('number.integer').describe(
              "Shipping price for the item. Does not account for the whole order's shipping price.",
            ),
            selectedSla: type('string').describe('Selected shipping option'),
            'shippingEstimate?': type('string').describe(
              'Estimated time until delivery for the item.',
            ),
          }),
        )
          .array()
          .describe('Array of objects containing logistics information of each item.'),
        'updateStatus?': type('string').describe(
          'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
        ),
      }).describe('Shipping information.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'orderForm?': type('string | null').describe(
        'This is `null` since this request does not depend on any previously existing orderForm information in the platform.',
      ),
      'orders?': type(
        type({
          'allowCancelation?': type('boolean').describe(
            'Indicates whether cancelation is allowed.',
          ),
          'allowChangeSeller?': type('boolean').describe(
            'Indicates whether seller changing is allowed.',
          ),
          'allowEdition?': type('boolean').describe('Indicates whether edition is allowed.'),
          'checkedInPickupPointId?': type('string | null').describe('Checked in pickuppoint.'),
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
            'documentType?': type('string').describe(
              'Type of the document informed by the customer.',
            ),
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
          'creationDate?': type('string').describe('Creation date.'),
          'followUpEmail?': type('string').describe('Follow up email address.'),
          'hostName?': type('string').describe('Host name.'),
          'isCheckedIn?': type('boolean').describe('Indicates whether order is checked in.'),
          'isCompleted?': type('boolean').describe('Indicates whether order is completed.'),
          'isUserDataVisible?': type('boolean').describe('Indicates whether user data is visible.'),
          'itemMetadata?': type({
            'items?': type(
              type({
                'detailUrl?': type('string').describe('Detail URL.'),
                'ean?': type('string | null').describe('European Article Number.'),
                'id?': type('string').describe('Item ID.'),
                'imageUrl?': type('string').describe('Image URL.'),
                'name?': type('string').describe('Product name.'),
                'productId?': type('string').describe('Product ID.'),
                'refId?': type('string').describe('Ref ID.'),
                'seller?': type('string').describe('Seller.'),
                'skuName?': type('string').describe('SKU name.'),
              }),
            )
              .array()
              .describe('List of objects containing metadata on each item in the order.'),
          }).describe('Item metadata.'),
          'items?': type(
            type({
              'additionalInfo?': type({
                'brandId?': type('string').describe('Brand ID.'),
                'brandName?': type('string').describe('Brand name.'),
                'dimension?': type('string | null').describe('Dimension.'),
                'offeringInfo?': type('string | null').describe('Offering information.'),
                'offeringType?': type('string | null').describe('Offering type.'),
                'offeringTypeId?': type('string | null').describe('Offering type ID.'),
              }).describe('Additional information.'),
              'attachments?': type('string[]').describe(
                'Array containing information on attachments.',
              ),
              'availability?': type('string').describe('Availability'),
              'bundleItems?': type(
                type({
                  'id?': type('number.integer').describe('Service identifier.'),
                  'name?': type('string').describe('Service name.'),
                  'price?': type('number.integer').describe('Service price in cents.'),
                  'type?': type('string').describe('Service type.'),
                }),
              )
                .array()
                .describe(
                  'Information on services sold along with the SKU. Example: a gift package.',
                ),
              'detailUrl?': type('string').describe('Detail URL.'),
              'ean?': type('string | null').describe('European Article Number.'),
              'id?': type('string').describe('ID of the item.'),
              'imageUrl?': type('string').describe('Image URL.'),
              'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
              'listPrice?': type('number.integer').describe('List price in cents.'),
              'manualPrice?': type('number.integer | null').describe('Manual price in cents.'),
              'manualPriceAppliedBy?': type('string | null').describe(
                'User that applied the manual price, if that is the case.',
              ),
              'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
              'measurementUnit?': type('string').describe('Measurement unit'),
              'modalType?': type('string | null').describe('Modal type.'),
              'name?': type('string').describe('Product name.'),
              'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
              'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
              'preSaleDate?': type('string | null').describe('Presale date.'),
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
                  'rawValue?': type('number.integer').describe('Price tag raw value.'),
                  'value?': type('number.integer').describe('Price tag value.'),
                }),
              )
                .array()
                .describe(
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                ),
              'priceValidUntil?': type('string').describe('Price expiration date and time.'),
              'productCategories?': type({
                '{ID}?': type('string').describe(
                  'Product category corresponding to the ID in the field key.',
                ),
              }).describe('Object, where each field is an ID from `productCategoryIds`.'),
              'productCategoryIds?': type('string').describe('Product category IDs.'),
              'productId?': type('string').describe('Product ID.'),
              'productRefId?': type('string').describe('Product Ref ID.'),
              'quantity?': type('number.integer').describe('Quantity.'),
              'refId?': type('string').describe('Ref ID.'),
              'rewardValue?': type('number.integer').describe('Reward value in cents.'),
              'seller?': type('string').describe('Seller.'),
              'sellerChain?': type(type('string').describe('Seller.'))
                .array()
                .describe(
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                ),
              'sellingPrice?': type('number.integer').describe(
                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              ),
              'skuName?': type('string').describe('SKU name.'),
              'tax?': type('number.integer').describe('Tax value in cents.'),
              'uniqueId?': type('string').describe('Unique ID.'),
              'unitMultiplier?': type('number.integer').describe('Unit multiplier'),
            }),
          )
            .array()
            .describe('Information on each item in the order.'),
          'lastChange?': type('string').describe('Last change.'),
          'merchantName?': type('string | null').describe('Merchant name.'),
          'orderFormCreationDate?': type('string').describe('`orderForm` creation date.'),
          'orderGroup?': type('string').describe(
            'Order group. Orders that involve different sellers are split into different orders of a same order group.',
          ),
          'orderId?': type('string').describe(
            'ID of the order in the Order Management System (OMS).',
          ),
          'paymentData?': type({
            'giftCards?': type(
              type({
                'balance?': type('number.integer').describe('Gift card balance in cents.'),
                'id?': type('string').describe('Gift card ID.'),
                'inUse?': type('boolean').describe('Indicates whether gift card is in use.'),
                'isSpecialCard?': type('boolean').describe(
                  'Indicates whether gift card is special.',
                ),
                'name?': type('string').describe('Gift card name.'),
                'redemptionCode?': type('string').describe('Gift card redemption code.'),
                'value?': type('number.integer').describe('Gift card value in cents.'),
              }),
            )
              .array()
              .describe('Gift card information, if it applies to the order.'),
            'transactions?': type(
              type({
                'isActive?': type('boolean').describe('Indicates whether transaction is active.'),
                'merchantName?': type('string').describe('Merchant name.'),
                'payments?': type(
                  type({
                    'accountId?': type('string').describe('Account ID.'),
                    'bin?': type('string').describe('Bin.'),
                    'installments?': type('number.integer').describe('Number of installments.'),
                    'paymentSystem?': type('string').describe('Payment system.'),
                    'referenceValue?': type('number.integer').describe(
                      'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                    ),
                    'value?': type('number.integer').describe(
                      'Value including interest, in case it applies. Displayed in cents.',
                    ),
                  }),
                )
                  .array()
                  .describe('Information on each payment.'),
                'sharedTransaction?': type('boolean').describe(
                  'Indicates whather transaction is shared.',
                ),
                'transactionId?': type('string').describe('Transaction ID.'),
              }),
            )
              .array()
              .describe('Information on each transaction pertinent to the order.'),
          }).describe("Information on the order's payment."),
          'ratesAndBenefitsData?': type({
            'rateAndBenefitsIdentifiers?': type('string[]').describe(
              'List with rates and benefits identifiers.',
            ),
            'teaser?': type('string[]').describe('List with rates and benefits teasers.'),
          }).describe('Information on rates and benefits that apply to the order.'),
          'roundingError?': type('number.integer').describe('Rounding error.'),
          'salesAssociateId?': type('string').describe(
            'Sales Associate (Seller) identification code.',
          ),
          'salesChannel?': type('string').describe('Sales channel.'),
          'sellerOrderId?': type('string | null').describe('ID of the order in the seller.'),
          'sellers?': type(
            type({
              'id?': type('string').describe('Seller ID.'),
              'logo?': type('string | null').describe('Seller logo.'),
              'name?': type('string').describe('Seller name.'),
            }),
          )
            .array()
            .describe('Information on each seller.'),
          'shippingData?': type({
            'address?': type({
              'addressId?': type('string').describe('Address ID.'),
              'addressType?': type('string').describe(
                'Type of address. For example, `Residential` or `Pickup`.',
              ),
              'city?': type('string').describe('City of the shipping address.'),
              'complement?': type('string | null').describe(
                'Complement to the shipping address, in case it applies.',
              ),
              'country?': type('string').describe(
                'Three letter ISO code of the country of the shipping address.',
              ),
              'geoCoordinates?': type('number[]').describe(
                'Array containing two floats with geocoordinates, first longitude, then latitude.',
              ),
              'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
              'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
              'number?': type('string').describe(
                'Number of the building, house or apartment in the shipping address.',
              ),
              'postalCode?': type('string').describe('Postal code.'),
              'receiverName?': type('string').describe(
                'Name of the person who is going to receive the order.',
              ),
              'reference?': type('string | null').describe(
                'Complement that might help locate the shipping address more precisely in case of delivery.',
              ),
              'state?': type('string').describe('State of the shipping address.'),
              'street?': type('string').describe('Street of the shipping address.'),
            }).describe('Address information.'),
            'availableAddresses?': type(
              type({
                'addressId?': type('string').describe('Address ID.'),
                'addressType?': type('string').describe(
                  'Type of address. For example, `Residential` or `Pickup`.',
                ),
                'city?': type('string').describe('City of the shipping address.'),
                'complement?': type('string').describe(
                  'Complement to the shipping address, in case it applies.',
                ),
                'country?': type('string').describe(
                  'Three letter ISO code of the country of the shipping address.',
                ),
                'geoCoordinates?': type('number[]').describe(
                  'Array containing two floats with geocoordinates, first longitude, then latitude.',
                ),
                'isDisposable?': type('boolean').describe(
                  'Indicates whether address is disposable.',
                ),
                'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
                'number?': type('string').describe(
                  'Number of the building, house or apartment in the shipping address.',
                ),
                'postalCode?': type('string').describe('Postal code.'),
                'receiverName?': type('string').describe(
                  'Name of the person who is going to receive the order.',
                ),
                'reference?': type('string | null').describe(
                  'Complement that might help locate the shipping address more precisely in case of delivery.',
                ),
                'state?': type('string').describe('State of the shipping address.'),
                'street?': type('string').describe('Street of the shipping address.'),
              }),
            )
              .array()
              .describe('Array with information on the available addresses for the order.'),
            'logisticsInfo?': type(
              type({
                'addressId?': type('string').describe('Address ID.'),
                'deliveryChannels?': type(
                  type({ 'id?': type('string').describe('Delivery channel ID.') }),
                )
                  .array()
                  .describe('List of available delivery channels.'),
                'itemId?': type('string').describe('Item ID.'),
                'itemIndex?': type('number.integer').describe(
                  'Index corresponding to the position of the object in the `items` array.',
                ),
                'selectedDeliveryChannel?': type('string').describe(
                  'Delivery channel selected by the customer.',
                ),
                'selectedSla?': type('string').describe('SLA selected by the customer.'),
                'shipsTo?': type(type('string').describe('Three letter country code.'))
                  .array()
                  .describe('List of countries that the item may be shipped to.'),
                'slas?': type(
                  type({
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
                    'id?': type('string').describe('SLA ID.'),
                    'listPrice?': type('number.integer').describe('List price in cents.'),
                    'lockTTL?': type('string').describe('Estimate date of delivery.'),
                    'name?': type('string').describe('SLA name.'),
                    'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
                    'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                    'pickupStoreInfo?': type({
                      'additionalInfo?': type('string | null').describe('Additional information.'),
                      'address?': type(
                        type({
                          'addressType?': type('string').describe(
                            'Type of address. For example, `Residential` or `Pickup`.',
                          ),
                          'city?': type('string').describe('City of the shipping address.'),
                          'complement?': type('string | null').describe(
                            'Complement to the shipping address, in case it applies.',
                          ),
                          'country?': type('string').describe(
                            'Three letter ISO code of the country of the shipping address.',
                          ),
                          'geoCoordinates?': type('number[]').describe(
                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                          ),
                          'neighborhood?': type('string').describe(
                            'Neighborhood of the shipping address.',
                          ),
                          'number?': type('string').describe(
                            'Number of the building, house or apartment in the shipping address.',
                          ),
                          'postalCode?': type('string').describe('Postal code.'),
                          'reference?': type('string | null').describe(
                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                          ),
                          'state?': type('string').describe('State of the shipping address.'),
                          'street?': type('string').describe('Street of the shipping address.'),
                        }),
                      )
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
                      'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                    ),
                    'shippingEstimateDate?':
                      type('string | null').describe('Shipping estimate date.'),
                    'tax?': type('number.integer').describe('Tax in cents.'),
                    'transitTime?': type('string').describe(
                      'Transit time. For instance, "three business days" is represented `3bd`.',
                    ),
                  }),
                )
                  .array()
                  .describe('Information on available SLAs.'),
              }),
            )
              .array()
              .describe(
                'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
              ),
            'selectedAddresses?': type(
              type({
                'addressId?': type('string').describe('Address ID.'),
                'addressType?': type('string').describe(
                  'Type of address. For example, `Residential` or `Pickup`.',
                ),
                'city?': type('string').describe('City of the shipping address.'),
                'complement?': type('string').describe(
                  'Complement to the shipping address, in case it applies.',
                ),
                'country?': type('string').describe(
                  'Three letter ISO code of the country of the shipping address.',
                ),
                'geoCoordinates?': type('number[]').describe(
                  'Array containing two floats with geocoordinates, first longitude, then latitude.',
                ),
                'isDisposable?': type('boolean').describe(
                  'Indicates whether address is disposable.',
                ),
                'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
                'number?': type('string').describe(
                  'Number of the building, house or apartment in the shipping address.',
                ),
                'postalCode?': type('string').describe('Postal code.'),
                'receiverName?': type('string').describe(
                  'Name of the person who is going to receive the order.',
                ),
                'reference?': type('string | null').describe(
                  'Complement that might help locate the shipping address more precisely in case of delivery.',
                ),
                'state?': type('string').describe('State of the shipping address.'),
                'street?': type('string').describe('Street of the shipping address.'),
              }),
            )
              .array()
              .describe('Array with information on the selected addresses for the order.'),
          }).describe('Shipping information pertinent to the order.'),
          'state?': type('string | null').describe('State.'),
          'storeId?': type('string | null').describe('Store ID.'),
          'timeZoneCreationDate?': type('string').describe('Time zone creation date.'),
          'timeZoneLastChange?': type('string').describe('Time zone last change.'),
          'totals?': type(
            type({
              'id?': type('string').describe('Total ID.'),
              'name?': type('string').describe('Total name.'),
              'value?': type('number.integer').describe('Total value.'),
            }),
          )
            .array()
            .describe('Information on order totals.'),
          'userType?': type('string').describe('User type.'),
          'value?': type('number.integer').describe('Value of the order.'),
        }),
      )
        .array()
        .describe('Information on each of the orders created.'),
      'transactionData?': type({
        'gatewayCallbackTemplatePath?': type('string').describe(
          'Template of the gateway callback path, which may later be used to send information about the transaction.',
        ),
        'merchantTransactions?': type(
          type({
            'id?': type('string').describe('ID of the seller.'),
            'merchantName?': type('string').describe(
              'Name of the merchant responsible for the sale.',
            ),
            'payments?': type(
              type({
                'accountId?': type('string | null').describe('Account ID.'),
                'bin?': type('string | null').describe('Payment bin.'),
                'giftCardId?': type('string | null').describe('Gift card ID.'),
                'giftCardProvider?': type('string | null').describe('Gift card provider.'),
                'giftCardRedemptionCode?': type('string | null').describe(
                  'Gift card redemption code.',
                ),
                'paymentSystem?': type('string').describe('Payment system.'),
                'referenceValue?': type('number.integer').describe(
                  'Reference value over which interests may be applied.',
                ),
                'tokenId?': type('string | null').describe('Token ID.'),
                'value?': type('number.integer').describe(
                  'Total value to be paid in this payment.',
                ),
              }),
            )
              .array()
              .describe('Information on each payment pertinent to the transaction.'),
            'transactionId?': type('string').describe('ID of the transaction in the platform.'),
          }),
        )
          .array()
          .describe('Information on each merchant transaction.'),
        'receiverUri?': type('string').describe('Receiver URI.'),
      }).describe('Information on each transaction pertinent to the order placed.'),
    })['~standard'],
  },
})

export const getApiCheckoutPubPickupPointsHandler = defineHandler({
  query: {
    '~standard': type({
      'geoCoordinates?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).array(),
      ),
      'postalCode?': 'string',
      'countryCode?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCheckoutPubPostalCodeCountryCodePostalCodeHandler = defineHandler({
  param: { '~standard': type({ countryCode: 'string', postalCode: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiCheckoutPubProfilesHandler = defineHandler({
  query: { '~standard': type({ email: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'availableAccounts?': type('string[]').describe('Available accounts.'),
      'availableAddresses?': type(
        type({
          'addressId?': type('string').describe('Address ID.'),
          'addressType?': type('string').describe('Address type.'),
          'city?': type('string').describe('City of the address.'),
          'complement?': type('string | null').describe('Complement to the address.'),
          'country?': type('string').describe('Country of the address. ISO three-letter code.'),
          'geoCoordinates?': type('number[]').describe(
            'Array containing two floats with geocoordinates, first longitude, then latitude.',
          ),
          'isDisposable?': type('boolean').describe('Indicates whether address is disposable.'),
          'neighborhood?': type('string').describe('Neighborhood of the address.'),
          'number?': type('string').describe('Number of the address.'),
          'receiverName?': type('string').describe('Name of the receiver.'),
          'reference?': type('string | null').describe(
            'Reference that may help in the location of the address.',
          ),
          'state?': type('string').describe('State of the address.'),
          'street?': type('string').describe('Street of the address.'),
        }),
      )
        .array()
        .describe('Information on each available address.'),
      'isComplete?': type('boolean').describe('Indicates whether customer profile is complete.'),
      'profileProvider?': type('string').describe('Profile provider.'),
      'userProfile?': type({
        'corporateDocument?': type('string | null').describe(
          'Document. Used for corporate clients.',
        ),
        'corporateName?': type('string | null').describe(
          'Name of the company. Used for corporate clients.',
        ),
        'corporatePhone?': type('string | null').describe(
          'Telephone number. Used for corporate clients.',
        ),
        'customerClass?': type('string | null').describe('Customer class.'),
        'document?': type('string').describe('Document.'),
        'documentType?': type('string').describe('Document type.'),
        'email?': type('string').describe('Email address.'),
        'firstName?': type('string').describe('First name.'),
        'isCorporate?': type('boolean').describe('Indicates whether client is corporate.'),
        'lastName?': type('string').describe('Last name.'),
        'phone?': type('string').describe('Telephone number.'),
        'profileCompleteOnLoading?': type('string | null').describe(
          'Profile complete when loading.',
        ),
        'profileErrorOnLoading?': type('string | null').describe('Profile error when loading.'),
        'stateInscription?': type('string | null').describe(
          'State inscription. Used for corporate clients.',
        ),
        'tradeName?': type('string | null').describe('Trade name. Used for corporate clients.'),
      }).describe('Customer profile information.'),
      'userProfileId?': type('string').describe('Unique ID associated with the customer profile.'),
    })['~standard'],
  },
})

export const getApiCheckoutPubRegionsRegionIdHandler = defineHandler({
  param: { '~standard': type({ regionId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      country: 'string',
      'postalCode?': 'string',
      'geoCoordinates?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).array(),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': type('string').describe('Region ID.'),
      'sellers?': type(
        type({
          'id?': type('string').describe('Seller ID.'),
          'logo?': type('string | null').describe('Seller logo.'),
          'name?': type('string').describe('Seller name.'),
        }),
      )
        .array()
        .describe('Array with information on each seller retrieved for the given region.'),
    })['~standard'],
  },
})

export const getApiCheckoutPvtConfigurationOrderFormHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postApiCheckoutPvtConfigurationOrderFormHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UpdateorderFormconfigurationRequestSchema['~standard'] },
})

export const getApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': WaitingTimeSchema['~standard'] },
})

export const getCheckoutChangeToAnonymousUserOrderFormIdHandler = defineHandler({
  param: { '~standard': type({ orderFormId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})
