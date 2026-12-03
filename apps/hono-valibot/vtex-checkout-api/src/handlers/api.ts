import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  PriceChangeRequestSchema,
  SetsinglecustomfieldvalueRequestSchema,
  UpdateorderFormconfigurationRequestSchema,
  WaitingTimeSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/checkout/pub/gatewayCallback/:orderGroup',
    sValidator('param', v.object({ orderGroup: v.optional(v.string(), '123456789') })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
        cookie: v.optional(
          v.string(),
          'Vtex_CHKO_Auth=0e/RpYIEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=; CheckoutDataAccess=0e/PoiTEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm',
    sValidator(
      'query',
      v.object({
        forceNewCart: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId',
    sValidator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'query',
      v.object({
        refreshOutdatedData: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientPreferencesData',
    sValidator('param', v.object({ orderFormId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        locale: v.pipe(
          v.optional(v.string(), 'EN'),
          v.description('Locale chosen by the shopper. Determines website language.'),
        ),
        optinNewsLetter: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Indicates whether the shopper opted in to receive the store's news letter.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientProfileData',
    sValidator('param', v.object({ orderFormId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          corporateDocument: v.pipe(
            v.optional(v.string(), '12345678000100'),
            v.description('Corporate document, if the customer is a legal entity.'),
          ),
          corporateName: v.pipe(
            v.optional(v.string(), 'company-name'),
            v.description('Company name, if the customer is a legal entity.'),
          ),
          corporatePhone: v.pipe(
            v.optional(v.string(), '+551100988887777'),
            v.description('Corporate phone number, if the customer is a legal entity.'),
          ),
          document: v.pipe(
            v.optional(v.string(), '123456789'),
            v.description('Document number informed by the customer.'),
          ),
          documentType: v.pipe(
            v.optional(v.string(), 'cpf'),
            v.description('Type of the document informed by the customer.'),
          ),
          email: v.pipe(
            v.optional(v.string(), 'customer@examplemail.com'),
            v.description("Customer's email address."),
          ),
          firstName: v.pipe(
            v.optional(v.string(), 'first-name'),
            v.description("Customer's first name."),
          ),
          isCorporate: v.pipe(
            v.optional(v.boolean(), false),
            v.description('`true` if the customer is a legal entity.'),
          ),
          lastName: v.pipe(
            v.optional(v.string(), 'last-name'),
            v.description("Customer's last name."),
          ),
          phone: v.pipe(
            v.optional(v.string(), '+55110988887777'),
            v.description("Customer's phone number."),
          ),
          stateInscription: v.pipe(
            v.optional(v.string(), '12345678'),
            v.description('State inscription, if the customer is a legal entity.'),
          ),
          tradeName: v.pipe(
            v.optional(v.string(), 'trade-name'),
            v.description('Trade name, if the customer is a legal entity.'),
          ),
        }),
        v.description("Customer's profile information."),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/marketingData',
    sValidator('param', v.object({ orderFormId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        coupon: v.pipe(
          v.optional(v.string(), 'free-shipping'),
          v.description(
            'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          ),
        ),
        marketingTags: v.pipe(
          v.optional(v.array(v.string()), ['tag1', 'tag2']),
          v.description('Marketing tags.'),
        ),
        utmCampaign: v.pipe(v.optional(v.string(), 'Black friday'), v.description('UTM campaign')),
        utmMedium: v.pipe(v.optional(v.string(), 'CPC'), v.description('UTM medium.')),
        utmSource: v.pipe(v.optional(v.string(), 'Facebook'), v.description('UTM source.')),
        utmiCampaign: v.pipe(
          v.optional(v.string(), 'utmi_campaign-exmaple'),
          v.description('utmi_campaign (internal utm)'),
        ),
        utmiPage: v.pipe(
          v.optional(v.string(), 'utmi_page-example'),
          v.description('utmi_page (internal utm)'),
        ),
        utmiPart: v.pipe(
          v.optional(v.string(), 'utmi_part-exmaple'),
          v.description('utmi_part (internal utm)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/merchantContextData',
    sValidator('param', v.object({ orderFormId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        salesAssociateData: v.pipe(
          v.object({
            salesAssociateId: v.pipe(
              v.optional(v.string(), 'seller123'),
              v.description(
                'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
              ),
            ),
          }),
          v.description('Sales Associate information.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/paymentData',
    sValidator('param', v.object({ orderFormId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          payments: v.pipe(
            v.array(
              v.object({
                group: v.pipe(
                  v.optional(v.string(), 'bankInvoicePaymentGroup'),
                  v.description('Payment system group.'),
                ),
                hasDefaultBillingAddress: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Indicates whether billing address for this payment is the default address.',
                  ),
                ),
                installments: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer()), 1),
                  v.description('Selected number of installments.'),
                ),
                installmentsInterestRate: v.pipe(
                  v.optional(v.number(), 0),
                  v.description("Installments' interest rate."),
                ),
                installmentsValue: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer()), 1),
                  v.description('Value of the installments.'),
                ),
                paymentSystem: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer()), 1),
                  v.description('Payment system ID.'),
                ),
                paymentSystemName: v.pipe(
                  v.optional(v.string(), 'Boleto Bancário'),
                  v.description('Payment system name.'),
                ),
                referenceValue: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer()), 100),
                  v.description(
                    'Reference value used to calculate total order value with interest.',
                  ),
                ),
                value: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer()), 100),
                  v.description('Total value assigned to this payment.'),
                ),
              }),
            ),
            v.description('Array with information on each payment chosen by the shopper.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/shippingData',
    sValidator('param', v.object({ orderFormId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          clearAddressIfPostalCodeNotFound: v.pipe(
            v.boolean(),
            v.description(
              'This field should be sent as `false` to prevent the address information from being filled in automatically based on the `postalCode` information.',
            ),
            v.metadata({ examples: [false] }),
          ),
          logisticsInfo: v.pipe(
            v.array(
              v.object({
                itemIndex: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer()), 0),
                  v.description('Index of item in items array'),
                ),
                selectedDeliveryChannel: v.pipe(
                  v.optional(v.string(), 'delivery'),
                  v.description(
                    'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                  ),
                ),
                selectedSla: v.pipe(
                  v.optional(v.string(), 'normal'),
                  v.description('Selected SLA. For example, `"normal"` or `"express"`.'),
                ),
              }),
            ),
            v.description(
              'Array with logistics information on each item of the `items` array in the `orderForm`.',
            ),
          ),
          selectedAddresses: v.pipe(
            v.array(
              v.object({
                addressType: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Type of address. For example, `Residential` or `Pickup`, among others.',
                    ),
                    v.metadata({ examples: ['residential'] }),
                  ),
                ),
                city: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('City of the shipping address.'),
                    v.metadata({ examples: ['Rio de Janeiro'] }),
                  ),
                ),
                complement: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Complement to the shipping address in case it applies.'),
                    v.metadata({ examples: ['3rd floor'] }),
                  ),
                ),
                country: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Three letter ISO code of the country of the shipping address.'),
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
                neighborhood: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Neighborhood of the shipping address.'),
                    v.metadata({ examples: ['Botafogo'] }),
                  ),
                ),
                number: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Number of the building, house or apartment in the shipping address.',
                    ),
                    v.metadata({ examples: ['300'] }),
                  ),
                ),
                postalCode: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Postal Code.'),
                    v.metadata({ examples: ['12345-000'] }),
                  ),
                ),
                receiverName: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Name of the person who is going to receive the order.'),
                    v.metadata({ examples: ['receiver-name'] }),
                  ),
                ),
                reference: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                    ),
                    v.metadata({ examples: ['Grey building'] }),
                  ),
                ),
                state: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('State of the shipping address.'),
                    v.metadata({ examples: ['RJ'] }),
                  ),
                ),
                street: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Street of the shipping address.'),
                    v.metadata({ examples: ['Praia de Botafogo'] }),
                  ),
                ),
              }),
            ),
            v.description('List of objects with addresses information.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/coupons',
    sValidator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        text: v.pipe(
          v.optional(v.string(), 'freeshipping'),
          v.description(
            'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId',
    sValidator('param', v.object({ orderFormId: v.string(), appId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(v.any(), v.description('Here you must add the pairs of Field Name and Field Value.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    sValidator(
      'param',
      v.object({ orderFormId: v.string(), appId: v.string(), appFieldName: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SetsinglecustomfieldvalueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    sValidator(
      'param',
      v.object({ orderFormId: v.string(), appId: v.string(), appFieldName: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId/installments',
    sValidator('param', v.object({ orderFormId: v.string() })),
    sValidator(
      'query',
      v.object({
        paymentSystem: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items',
    sValidator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'query',
      v.object({
        allowedOutdatedData: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          ['paymentData'],
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          orderItems: v.pipe(
            v.array(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the SKU in VTEX platform.'),
                  v.metadata({ examples: ['2005'] }),
                ),
                index: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The position of the item in the array.'),
                  v.metadata({ examples: [0] }),
                ),
                price: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Price of the item in cents. Send this value in case you want to make a bulk price change.',
                    ),
                    v.metadata({ examples: [1099] }),
                  ),
                ),
                quantity: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The quantity of the item (SKU) in the cart.'),
                  v.metadata({ examples: [3] }),
                ),
                seller: v.pipe(
                  v.string(),
                  v.description('The seller responsible for the SKU.'),
                  v.metadata({ examples: ['1'] }),
                ),
              }),
            ),
            v.description(
              'Array containing the cart items. Each object inside this array corresponds to a different item.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/removeAll',
    sValidator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(v.optional(v.partial(v.object({})), {}), v.description('This object must be empty.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/update',
    sValidator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'query',
      v.object({
        allowedOutdatedData: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          ['paymentData'],
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          orderItems: v.pipe(
            v.array(
              v.object({
                index: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The position of the item in the array.'),
                  v.metadata({ examples: [0] }),
                ),
                quantity: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('The quantity of the item in the cart.'),
                  v.metadata({ examples: [3] }),
                ),
              }),
            ),
            v.description(
              'Array containing the cart items. Each object inside this array corresponds to a different item.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/items/:itemIndex/price',
    sValidator(
      'param',
      v.object({
        orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a'),
        itemIndex: v.string(),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', PriceChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/messages/clear',
    sValidator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(v.optional(v.partial(v.object({})), {}), v.description('This object must be empty.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/checkout/pub/orderForm/:orderFormId/profile',
    sValidator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        ignoreProfileData: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates whether profile data should be ignored.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/transaction',
    sValidator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        interestValue: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('Interest rate to be used in case it applies.'),
        ),
        optinNewsLetter: v.pipe(
          v.optional(v.boolean(), false),
          v.description('True if the shopper opted to receive the newsletter.'),
        ),
        referenceId: v.pipe(
          v.optional(v.string(), '41a22925298a4ddca95318131a25b000'),
          v.description(
            'ID of the `orderForm` corresponding to the cart from which to place the order. This is the same as the `orderFormId` parameter.',
          ),
        ),
        referenceValue: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 6800),
          v.description(
            'Reference value of the order for calculating interest if that is the case. Can be equal to the total value and does not separate cents. For example, $24.99 is represented `2499`.',
          ),
        ),
        savePersonalData: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "`true` if the shopper's data provided during checkout should be saved for future reference.",
          ),
        ),
        value: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 6800),
          v.description(
            'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForms/simulation',
    sValidator(
      'query',
      v.object({
        RnbBehavior: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.looseObject({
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
          postalCode: v.optional(
            v.pipe(
              v.string(),
              v.description('Postal code.'),
              v.metadata({ examples: ['12345-000'] }),
            ),
          ),
        }),
        v.check((input) => ['id', 'quantity', 'seller'].every((key) => key in input)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orders',
    sValidator(
      'query',
      v.partial(
        v.object({
          sc: v.pipe(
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
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        clientProfileData: v.pipe(
          v.object({
            corporateDocument: v.pipe(
              v.optional(v.string(), '12345678000100'),
              v.description('Corporate document, if the customer is a legal entity.'),
            ),
            corporateName: v.pipe(
              v.optional(v.string(), 'company-name'),
              v.description('Company name, if the customer is a legal entity.'),
            ),
            corporatePhone: v.pipe(
              v.optional(v.string(), '+551100988887777'),
              v.description('Corporate phone number, if the customer is a legal entity.'),
            ),
            document: v.pipe(
              v.optional(v.string(), '123456789'),
              v.description('Document number informed by the customer.'),
            ),
            documentType: v.pipe(
              v.optional(v.string(), 'cpf'),
              v.description('Type of the document informed by the customer.'),
            ),
            email: v.pipe(
              v.optional(v.string(), 'customer@examplemail.com'),
              v.description("Customer's email address."),
            ),
            firstName: v.pipe(
              v.optional(v.string(), 'first-name'),
              v.description("Customer's first name."),
            ),
            isCorporate: v.pipe(
              v.optional(v.boolean(), false),
              v.description('`true` if the customer is a legal entity.'),
            ),
            lastName: v.pipe(
              v.optional(v.string(), 'last-name'),
              v.description("Customer's last name."),
            ),
            phone: v.pipe(
              v.optional(v.string(), '+55110988887777'),
              v.description("Customer's phone number."),
            ),
            stateInscription: v.pipe(
              v.optional(v.string(), '12345678'),
              v.description('State inscription, if the customer is a legal entity.'),
            ),
            tradeName: v.pipe(
              v.optional(v.string(), 'trade-name'),
              v.description('Trade name, if the customer is a legal entity.'),
            ),
          }),
          v.description(
            "Customer's profile information. The `email` functions as a customer's ID.\n\r\n\rFor customers already in your database, sending only the email address is enough to register the order to the shopper’s existing account.\n\r\n\r> If the shopper exists in you database but is not logged in, sending other profile information along with the email will cause the platform to fail placing the order. This happens because this action is interpreted as an attempt to edit profile data, which is not possible unless the customer is logged in to the store.",
          ),
        ),
        items: v.pipe(
          v.array(
            v.pipe(
              v.object({
                attachments: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description('Array containing information on attachments.'),
                  ),
                ),
                bundleItems: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('Service identifier.'),
                            v.metadata({ examples: ['id-example'] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Service name.'),
                            v.metadata({ examples: ['name-example'] }),
                          ),
                          price: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Service price. The last two digits are the cents.'),
                            v.metadata({ examples: [199] }),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description('Service type.'),
                            v.metadata({ examples: ['type-example'] }),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'Information on services sold along with the SKU. Example: a gift package.',
                    ),
                  ),
                ),
                commission: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Comission.'),
                    v.metadata({ examples: [10] }),
                  ),
                ),
                freightCommission: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Freight comission'),
                    v.metadata({ examples: [10] }),
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The SKU ID.'),
                  v.metadata({ examples: ['123'] }),
                ),
                isGift: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Indicates whether the order is a gift.'),
                ),
                itemAttachment: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        content: v.pipe(
                          v.string(),
                          v.description(
                            'Content referring to the customization requested by the customer.',
                          ),
                          v.metadata({ examples: ['content-example'] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Attachment name.'),
                          v.metadata({ examples: ['name-example'] }),
                        ),
                      }),
                    ),
                    v.description('Item attachment.'),
                  ),
                ),
                measurementUnit: v.pipe(
                  v.optional(v.string(), 'g'),
                  v.description('SKU measurement unit.'),
                ),
                price: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                    ),
                    v.metadata({ examples: [2499] }),
                  ),
                ),
                priceTags: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        identifier: v.pipe(
                          v.optional(v.string(), '1234abc-5678b-1234c'),
                          v.description('Price tag identifier.'),
                        ),
                        isPercentual: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            '`true` if price tag value is applied through a percentage.',
                          ),
                        ),
                        name: v.pipe(
                          v.optional(v.string(), 'discount@name-1234abc-5678b-1234c'),
                          v.description('Price tag name.'),
                        ),
                        rawValue: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), -12),
                          v.description('Price tag raw value.'),
                        ),
                        value: v.pipe(
                          v.optional(v.pipe(v.number(), v.integer()), -1200),
                          v.description('Price tag value.'),
                        ),
                      }),
                    ),
                    v.description(
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                    ),
                  ),
                ),
                quantity: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
                unitMultiplier: v.pipe(
                  v.optional(v.pipe(v.number(), v.integer()), 1),
                  v.description('SKU unit multiplier.'),
                ),
              }),
              v.metadata({ examples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
            ),
          ),
          v.description("Array of objects containing information on each of the order's items."),
        ),
        marketingData: v.optional(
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
              v.optional(v.string(), 'utmi_campaign-exmaple'),
              v.description('utmi_campaign (internal utm)'),
            ),
            utmiPage: v.pipe(
              v.optional(v.string(), 'utmi_page-example'),
              v.description('utmi_page (internal utm)'),
            ),
            utmiPart: v.pipe(
              v.optional(v.string(), 'utmi_part-exmaple'),
              v.description('utmi_part (internal utm)'),
            ),
          }),
        ),
        openTextField: v.pipe(
          v.optional(v.string(), 'open-text-example'),
          v.description(
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
          ),
        ),
        paymentData: v.pipe(
          v.object({
            giftCardMessages: v.optional(
              v.pipe(
                v.array(v.optional(v.any(), 'message-example')),
                v.description('Array of gift card messages.'),
              ),
            ),
            giftCards: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    balance: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Gift card balance.'),
                        v.metadata({ examples: [500] }),
                      ),
                    ),
                    id: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Gift card ID.'),
                        v.metadata({ examples: ['1390324156495k195pmab4rall3di'] }),
                      ),
                    ),
                    inUse: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('Indicates whether gift card is in use.'),
                        v.metadata({ examples: [true] }),
                      ),
                    ),
                    isSpecialCard: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('Indicates whether gift card is special.'),
                        v.metadata({ examples: [false] }),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Gift card name.'),
                        v.metadata({ examples: ['name-example'] }),
                      ),
                    ),
                    redemptionCode: v.pipe(
                      v.string(),
                      v.description('Gift card redemption code.'),
                      v.metadata({ examples: ['HYUO-TEZZ-QFFT-HTFR'] }),
                    ),
                    value: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Gift card value.'),
                      v.metadata({ examples: [500] }),
                    ),
                  }),
                ),
                v.description('Gift card information, if it applies to the order.'),
              ),
            ),
            paymentSystems: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    description: v.pipe(
                      v.optional(v.string(), 'description-example'),
                      v.description('Description.'),
                    ),
                    groupName: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Payment group name.'),
                        v.metadata({ examples: ['creditCardPaymentGroup'] }),
                      ),
                    ),
                    id: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Payment system ID.'),
                        v.metadata({ examples: [2] }),
                      ),
                    ),
                    isCustom: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('Indicates whether it is custom.'),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Payment system name.'),
                        v.metadata({ examples: ['Visa'] }),
                      ),
                    ),
                    requiresDocument: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('Indicates whether a document is required.'),
                    ),
                    selected: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('Indicates whether this payment system has been selected.'),
                    ),
                    stringId: v.pipe(
                      v.optional(v.string(), '12345abc'),
                      v.description('String ID.'),
                    ),
                    template: v.pipe(
                      v.optional(v.string(), 'creditCardPaymentGroup-template'),
                      v.description('Template.'),
                    ),
                    validator: v.optional(
                      v.pipe(
                        v.object({
                          cardCodeMask: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Card code mask.'),
                              v.metadata({ examples: ['999'] }),
                            ),
                          ),
                          cardCodeRegex: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Card code regular expression.'),
                              v.metadata({ examples: ['[^0-9]'] }),
                            ),
                          ),
                          mask: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Validator mask.'),
                              v.metadata({ examples: ['9999 9999 9999 9999'] }),
                            ),
                          ),
                          regex: v.optional(
                            v.pipe(v.string(), v.description(''), v.metadata({ examples: ['^4'] })),
                          ),
                          weights: v.pipe(
                            v.optional(
                              v.array(v.pipe(v.number(), v.integer())),
                              [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2],
                            ),
                            v.description('Weights.'),
                          ),
                        }),
                        v.description('Payment system validator.'),
                      ),
                    ),
                  }),
                ),
                v.description('Information on payment systems.'),
              ),
            ),
            payments: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    accountId: v.pipe(
                      v.optional(v.string(), 'accountID-example'),
                      v.description('Account ID.'),
                    ),
                    bin: v.pipe(v.optional(v.string(), '2'), v.description('Payment bin.')),
                    installments: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 2),
                      v.description('Number of installments.'),
                    ),
                    paymentSystem: v.pipe(
                      v.optional(v.string(), '12'),
                      v.description('Payment system.'),
                    ),
                    referenceValue: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 16175),
                      v.description(
                        'Reference value for calculating interest rates, in case it applies.',
                      ),
                    ),
                    value: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 16175),
                      v.description('Value including interest, in case it applies.'),
                    ),
                  }),
                  v.description(''),
                ),
              ),
              v.description('Payment information.'),
            ),
            updateStatus: v.pipe(
              v.optional(v.string(), 'updated'),
              v.description(
                'Indicates whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
              ),
            ),
          }),
          v.description('Payment infomation.'),
        ),
        salesAssociateData: v.optional(
          v.pipe(
            v.object({
              salesAssociateId: v.pipe(
                v.optional(v.string(), 'seller123'),
                v.description(
                  'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
                ),
              ),
            }),
            v.description('Sales Associate information.'),
          ),
        ),
        shippingData: v.pipe(
          v.object({
            address: v.optional(
              v.pipe(
                v.object({
                  addressId: v.pipe(v.optional(v.string(), 'Home'), v.description('Address ID.')),
                  addressType: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Type of address. For example, `Residential` or `Pickup`, among others.',
                      ),
                      v.metadata({ examples: ['residential'] }),
                    ),
                  ),
                  city: v.pipe(
                    v.optional(v.string(), 'Rio de Janeiro'),
                    v.description('City of the shipping address.'),
                  ),
                  complement: v.pipe(
                    v.optional(v.string(), '3rd floor'),
                    v.description('Complement to the shipping address in case it applies.'),
                  ),
                  country: v.pipe(
                    v.optional(v.string(), 'BRA'),
                    v.description('Three letter ISO code of the country of the shipping address.'),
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
                  neighborhood: v.pipe(
                    v.optional(v.string(), 'Botafogo'),
                    v.description('Neighborhood of the shipping address.'),
                  ),
                  number: v.pipe(
                    v.optional(v.string(), '300'),
                    v.description(
                      'Number of the building, house or apartment in the shipping address.',
                    ),
                  ),
                  postalCode: v.pipe(
                    v.optional(v.string(), '12345-000'),
                    v.description('Postal Code.'),
                  ),
                  receiverName: v.pipe(
                    v.optional(v.string(), 'receiver-name'),
                    v.description('Name of the person who is going to receive the order.'),
                  ),
                  reference: v.pipe(
                    v.optional(v.string(), 'Grey building'),
                    v.description(
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                    ),
                  ),
                  state: v.pipe(
                    v.optional(v.string(), 'Rio de Janeiro'),
                    v.description('State of the shipping address.'),
                  ),
                  street: v.pipe(
                    v.optional(v.string(), 'Praia de Botafogo'),
                    v.description('Street of the shipping address.'),
                  ),
                }),
                v.description(
                  'Shipping address.\n\r\n\rFor customers already in your data base, it is enough to send this object only with an `addressId`, which you may obtain from a [Cart simulation request](https://developers.vtex.com/vtex-rest-api/reference/shopping-cart#cartsimulation), for example.',
                ),
              ),
            ),
            logisticsInfo: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    deliveryWindow: v.optional(
                      v.pipe(
                        v.object({
                          endDateUtc: v.pipe(
                            v.optional(v.string(), '2021-07-13T23:59:59+00:00'),
                            v.description('Delivery window ending day and time in UTC.'),
                          ),
                          lisPrice: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 0),
                            v.description('Delivery window list price.'),
                          ),
                          price: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 0),
                            v.description('Delivery window price.'),
                          ),
                          startDateUtc: v.pipe(
                            v.optional(v.string(), '2021-07-13T00:00:00+00:00'),
                            v.description('Delivery window starting day and time in UTC.'),
                          ),
                          tax: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 0),
                            v.description('Delivery window tax.'),
                          ),
                        }),
                        v.description(
                          'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                        ),
                      ),
                    ),
                    itemIndex: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 0),
                      v.description('Index of the item in the `items` array, starting from 0.'),
                    ),
                    lockTTL: v.pipe(
                      v.optional(v.string(), '8d'),
                      v.description('Logistics reservation waiting time.'),
                    ),
                    price: v.pipe(
                      v.optional(v.pipe(v.number(), v.integer()), 1099),
                      v.description(
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                      ),
                    ),
                    selectedSla: v.pipe(
                      v.optional(v.string(), 'Express'),
                      v.description('Selected shipping option'),
                    ),
                    shippingEstimate: v.pipe(
                      v.optional(v.string(), '7d'),
                      v.description('Estimated time until delivery for the item.'),
                    ),
                  }),
                ),
                v.description('Array of objects containing logistics information of each item.'),
              ),
            ),
            updateStatus: v.pipe(
              v.optional(v.string(), 'updated'),
              v.description(
                'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
              ),
            ),
          }),
          v.description('Shipping information.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/pickup-points',
    sValidator(
      'query',
      v.object({
        geoCoordinates: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.metadata({ examples: [-47.924747467041016] }),
              ),
            ),
          ),
          ['-47.924747467041016', '-15.832582473754883'],
        ),
        postalCode: v.optional(v.string(), '1234000'),
        countryCode: v.optional(v.string(), 'BRA'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/postal-code/:countryCode/:postalCode',
    sValidator(
      'param',
      v.object({
        countryCode: v.optional(v.string(), 'BRA'),
        postalCode: v.optional(v.string(), '1234000'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/profiles',
    sValidator('query', v.object({ email: v.optional(v.string(), 'clark.kent@examplemail.com') })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/regions/:regionId',
    sValidator(
      'param',
      v.object({
        regionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['v2.1BB18CE648B5111D0933734ED83EC783'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        country: v.optional(v.string(), 'BRA'),
        postalCode: v.optional(v.string(), '1234000'),
        geoCoordinates: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.metadata({ examples: [-47.924747467041016] }),
              ),
            ),
          ),
          ['-47.924747467041016', '-15.832582473754883'],
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/orderForm',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/orderForm',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', UpdateorderFormconfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', WaitingTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
