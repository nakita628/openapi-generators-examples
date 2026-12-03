import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PriceChangeRequestSchema,
  SetsinglecustomfieldvalueRequestSchema,
  UpdateorderFormconfigurationRequestSchema,
  WaitingTimeSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/checkout/pub/gatewayCallback/:orderGroup',
    sValidator('param', type({ orderGroup: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string', cookie: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm',
    sValidator(
      'query',
      type({
        'forceNewCart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator(
      'query',
      type({
        'refreshOutdatedData?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientPreferencesData',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'locale?': type('string').describe(
          'Locale chosen by the shopper. Determines website language.',
        ),
        'optinNewsLetter?': type('boolean').describe(
          "Indicates whether the shopper opted in to receive the store's news letter.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientProfileData',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
      }).describe("Customer's profile information."),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/marketingData',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/merchantContextData',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        salesAssociateData: type({
          'salesAssociateId?': type('string').describe(
            'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
          ),
        }).describe('Sales Associate information.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/paymentData',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/shippingData',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/coupons',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'text?': type('string').describe(
          'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId',
    sValidator('param', type({ orderFormId: 'string', appId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type('unknown').describe('Here you must add the pairs of Field Name and Field Value.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    sValidator('param', type({ orderFormId: 'string', appId: 'string', appFieldName: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SetsinglecustomfieldvalueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    sValidator('param', type({ orderFormId: 'string', appId: 'string', appFieldName: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId/installments',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator(
      'query',
      type({
        paymentSystem: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator(
      'query',
      type({
        'allowedOutdatedData?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/removeAll',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type({}).describe('This object must be empty.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/update',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator(
      'query',
      type({
        'allowedOutdatedData?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/items/:itemIndex/price',
    sValidator('param', type({ orderFormId: 'string', itemIndex: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', PriceChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/messages/clear',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type({}).describe('This object must be empty.')),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/checkout/pub/orderForm/:orderFormId/profile',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'ignoreProfileData?': type('boolean').describe(
          'Indicates whether profile data should be ignored.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/transaction',
    sValidator('param', type({ orderFormId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForms/simulation',
    sValidator(
      'query',
      type({
        'RnbBehavior?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orders',
    sValidator(
      'query',
      type({
        'sc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
          'documentType?': type('string').describe(
            'Type of the document informed by the customer.',
          ),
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
            'attachments?': type('string[]').describe(
              'Array containing information on attachments.',
            ),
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
              .describe(
                'Information on services sold along with the SKU. Example: a gift package.',
              ),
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
              value: type('number.integer').describe(
                'Value including interest, in case it applies.',
              ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/pickup-points',
    sValidator(
      'query',
      type({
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
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/postal-code/:countryCode/:postalCode',
    sValidator('param', type({ countryCode: 'string', postalCode: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/profiles',
    sValidator('query', type({ email: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/regions/:regionId',
    sValidator('param', type({ regionId: 'string' })),
    sValidator(
      'query',
      type({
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
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/orderForm',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/orderForm',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', UpdateorderFormconfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', WaitingTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
