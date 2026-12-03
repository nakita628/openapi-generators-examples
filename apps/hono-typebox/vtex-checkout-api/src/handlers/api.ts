import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PriceChangeRequestSchema,
  SetsinglecustomfieldvalueRequestSchema,
  UpdateorderFormconfigurationRequestSchema,
  WaitingTimeSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/checkout/pub/gatewayCallback/:orderGroup',
    tbValidator(
      'param',
      Type.Object({ orderGroup: Type.Optional(Type.String({ default: '123456789' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        cookie: Type.Optional(
          Type.String({
            default:
              'Vtex_CHKO_Auth=0e/RpYIEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=; CheckoutDataAccess=0e/PoiTEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm',
    tbValidator(
      'query',
      Type.Object({
        forceNewCart: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        refreshOutdatedData: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientPreferencesData',
    tbValidator('param', Type.Object({ orderFormId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        locale: Type.Optional(
          Type.String({
            description: 'Locale chosen by the shopper. Determines website language.',
            default: 'EN',
          }),
        ),
        optinNewsLetter: Type.Optional(
          Type.Boolean({
            description:
              "Indicates whether the shopper opted in to receive the store's news letter.",
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientProfileData',
    tbValidator('param', Type.Object({ orderFormId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          corporateDocument: Type.Optional(
            Type.String({
              description: 'Corporate document, if the customer is a legal entity.',
              default: '12345678000100',
            }),
          ),
          corporateName: Type.Optional(
            Type.String({
              description: 'Company name, if the customer is a legal entity.',
              default: 'company-name',
            }),
          ),
          corporatePhone: Type.Optional(
            Type.String({
              description: 'Corporate phone number, if the customer is a legal entity.',
              default: '+551100988887777',
            }),
          ),
          document: Type.Optional(
            Type.String({
              description: 'Document number informed by the customer.',
              default: '123456789',
            }),
          ),
          documentType: Type.Optional(
            Type.String({
              description: 'Type of the document informed by the customer.',
              default: 'cpf',
            }),
          ),
          email: Type.Optional(
            Type.String({
              description: "Customer's email address.",
              default: 'customer@examplemail.com',
            }),
          ),
          firstName: Type.Optional(
            Type.String({ description: "Customer's first name.", default: 'first-name' }),
          ),
          isCorporate: Type.Optional(
            Type.Boolean({
              description: '`true` if the customer is a legal entity.',
              default: false,
            }),
          ),
          lastName: Type.Optional(
            Type.String({ description: "Customer's last name.", default: 'last-name' }),
          ),
          phone: Type.Optional(
            Type.String({ description: "Customer's phone number.", default: '+55110988887777' }),
          ),
          stateInscription: Type.Optional(
            Type.String({
              description: 'State inscription, if the customer is a legal entity.',
              default: '12345678',
            }),
          ),
          tradeName: Type.Optional(
            Type.String({
              description: 'Trade name, if the customer is a legal entity.',
              default: 'trade-name',
            }),
          ),
        },
        { description: "Customer's profile information." },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/marketingData',
    tbValidator('param', Type.Object({ orderFormId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        coupon: Type.Optional(
          Type.String({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
            default: 'free-shipping',
          }),
        ),
        marketingTags: Type.Optional(
          Type.Array(Type.String(), { description: 'Marketing tags.', default: ['tag1', 'tag2'] }),
        ),
        utmCampaign: Type.Optional(
          Type.String({ description: 'UTM campaign', default: 'Black friday' }),
        ),
        utmMedium: Type.Optional(Type.String({ description: 'UTM medium.', default: 'CPC' })),
        utmSource: Type.Optional(Type.String({ description: 'UTM source.', default: 'Facebook' })),
        utmiCampaign: Type.Optional(
          Type.String({
            description: 'utmi_campaign (internal utm)',
            default: 'utmi_campaign-exmaple',
          }),
        ),
        utmiPage: Type.Optional(
          Type.String({ description: 'utmi_page (internal utm)', default: 'utmi_page-example' }),
        ),
        utmiPart: Type.Optional(
          Type.String({ description: 'utmi_part (internal utm)', default: 'utmi_part-exmaple' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/merchantContextData',
    tbValidator('param', Type.Object({ orderFormId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        salesAssociateData: Type.Object(
          {
            salesAssociateId: Type.Optional(
              Type.String({
                description:
                  'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
                default: 'seller123',
              }),
            ),
          },
          { description: 'Sales Associate information.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/paymentData',
    tbValidator('param', Type.Object({ orderFormId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        payments: Type.Optional(
          Type.Array(
            Type.Object({
              group: Type.Optional(
                Type.String({
                  description: 'Payment system group.',
                  default: 'bankInvoicePaymentGroup',
                }),
              ),
              hasDefaultBillingAddress: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates whether billing address for this payment is the default address.',
                  default: false,
                }),
              ),
              installments: Type.Optional(
                Type.Integer({ description: 'Selected number of installments.', default: 1 }),
              ),
              installmentsInterestRate: Type.Optional(
                Type.Number({ description: "Installments' interest rate.", default: 0 }),
              ),
              installmentsValue: Type.Optional(
                Type.Integer({ description: 'Value of the installments.', default: 1 }),
              ),
              paymentSystem: Type.Optional(
                Type.Integer({ description: 'Payment system ID.', default: 1 }),
              ),
              paymentSystemName: Type.Optional(
                Type.String({ description: 'Payment system name.', default: 'Boleto Bancário' }),
              ),
              referenceValue: Type.Optional(
                Type.Integer({
                  description: 'Reference value used to calculate total order value with interest.',
                  default: 100,
                }),
              ),
              value: Type.Optional(
                Type.Integer({
                  description: 'Total value assigned to this payment.',
                  default: 100,
                }),
              ),
            }),
            { description: 'Array with information on each payment chosen by the shopper.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/shippingData',
    tbValidator('param', Type.Object({ orderFormId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clearAddressIfPostalCodeNotFound: Type.Optional(
          Type.Boolean({
            description:
              'This field should be sent as `false` to prevent the address information from being filled in automatically based on the `postalCode` information.',
            examples: [false],
          }),
        ),
        logisticsInfo: Type.Optional(
          Type.Array(
            Type.Object({
              itemIndex: Type.Optional(
                Type.Integer({ description: 'Index of item in items array', default: 0 }),
              ),
              selectedDeliveryChannel: Type.Optional(
                Type.String({
                  description:
                    'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                  default: 'delivery',
                }),
              ),
              selectedSla: Type.Optional(
                Type.String({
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
        selectedAddresses: Type.Optional(
          Type.Array(
            Type.Object({
              addressType: Type.Optional(
                Type.String({
                  description:
                    'Type of address. For example, `Residential` or `Pickup`, among others.',
                  examples: ['residential'],
                }),
              ),
              city: Type.Optional(
                Type.String({
                  description: 'City of the shipping address.',
                  examples: ['Rio de Janeiro'],
                }),
              ),
              complement: Type.Optional(
                Type.String({
                  description: 'Complement to the shipping address in case it applies.',
                  examples: ['3rd floor'],
                }),
              ),
              country: Type.Optional(
                Type.String({
                  description: 'Three letter ISO code of the country of the shipping address.',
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
              neighborhood: Type.Optional(
                Type.String({
                  description: 'Neighborhood of the shipping address.',
                  examples: ['Botafogo'],
                }),
              ),
              number: Type.Optional(
                Type.String({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                  examples: ['300'],
                }),
              ),
              postalCode: Type.Optional(
                Type.String({ description: 'Postal Code.', examples: ['12345-000'] }),
              ),
              receiverName: Type.Optional(
                Type.String({
                  description: 'Name of the person who is going to receive the order.',
                  examples: ['receiver-name'],
                }),
              ),
              reference: Type.Optional(
                Type.String({
                  description:
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                  examples: ['Grey building'],
                }),
              ),
              state: Type.Optional(
                Type.String({ description: 'State of the shipping address.', examples: ['RJ'] }),
              ),
              street: Type.Optional(
                Type.String({
                  description: 'Street of the shipping address.',
                  examples: ['Praia de Botafogo'],
                }),
              ),
            }),
            { description: 'List of objects with addresses information.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/coupons',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        text: Type.Optional(
          Type.String({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
            default: 'freeshipping',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId',
    tbValidator('param', Type.Object({ orderFormId: Type.String(), appId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Any({ description: 'Here you must add the pairs of Field Name and Field Value.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.String(),
        appId: Type.String(),
        appFieldName: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', SetsinglecustomfieldvalueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.String(),
        appId: Type.String(),
        appFieldName: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId/installments',
    tbValidator('param', Type.Object({ orderFormId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        paymentSystem: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        allowedOutdatedData: Type.Optional(Type.Array(Type.Any(), { default: ['paymentData'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        orderItems: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String({
                description: 'The ID of the SKU in VTEX platform.',
                examples: ['2005'],
              }),
              index: Type.Integer({
                description: 'The position of the item in the array.',
                examples: [0],
              }),
              price: Type.Optional(
                Type.Integer({
                  description:
                    'Price of the item in cents. Send this value in case you want to make a bulk price change.',
                  examples: [1099],
                }),
              ),
              quantity: Type.Integer({
                description: 'The quantity of the item (SKU) in the cart.',
                examples: [3],
              }),
              seller: Type.String({
                description: 'The seller responsible for the SKU.',
                examples: ['1'],
              }),
            }),
            {
              description:
                'Array containing the cart items. Each object inside this array corresponds to a different item.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/removeAll',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Optional(Type.Object({}, { description: 'This object must be empty.', default: {} })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/update',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        allowedOutdatedData: Type.Optional(Type.Array(Type.Any(), { default: ['paymentData'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        orderItems: Type.Optional(
          Type.Array(
            Type.Object({
              index: Type.Integer({
                description: 'The position of the item in the array.',
                examples: [0],
              }),
              quantity: Type.Integer({
                description: 'The quantity of the item in the cart.',
                examples: [3],
              }),
            }),
            {
              description:
                'Array containing the cart items. Each object inside this array corresponds to a different item.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/items/:itemIndex/price',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
        itemIndex: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', PriceChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/messages/clear',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Optional(Type.Object({}, { description: 'This object must be empty.', default: {} })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/checkout/pub/orderForm/:orderFormId/profile',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ignoreProfileData: Type.Optional(
          Type.Boolean({
            description: 'Indicates whether profile data should be ignored.',
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/transaction',
    tbValidator(
      'param',
      Type.Object({
        orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        interestValue: Type.Optional(
          Type.Integer({ description: 'Interest rate to be used in case it applies.', default: 0 }),
        ),
        optinNewsLetter: Type.Optional(
          Type.Boolean({
            description: 'True if the shopper opted to receive the newsletter.',
            default: false,
          }),
        ),
        referenceId: Type.Optional(
          Type.String({
            description:
              'ID of the `orderForm` corresponding to the cart from which to place the order. This is the same as the `orderFormId` parameter.',
            default: '41a22925298a4ddca95318131a25b000',
          }),
        ),
        referenceValue: Type.Optional(
          Type.Integer({
            description:
              'Reference value of the order for calculating interest if that is the case. Can be equal to the total value and does not separate cents. For example, $24.99 is represented `2499`.',
            default: 6800,
          }),
        ),
        savePersonalData: Type.Optional(
          Type.Boolean({
            description:
              "`true` if the shopper's data provided during checkout should be saved for future reference.",
            default: false,
          }),
        ),
        value: Type.Optional(
          Type.Integer({
            description:
              'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
            default: 6800,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForms/simulation',
    tbValidator(
      'query',
      Type.Object({
        RnbBehavior: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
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
        postalCode: Type.Optional(
          Type.String({ description: 'Postal code.', examples: ['12345-000'] }),
        ),
        id: Type.Unknown(),
        quantity: Type.Unknown(),
        seller: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orders',
    tbValidator(
      'query',
      Type.Object({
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
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clientProfileData: Type.Object(
          {
            corporateDocument: Type.Optional(
              Type.String({
                description: 'Corporate document, if the customer is a legal entity.',
                default: '12345678000100',
              }),
            ),
            corporateName: Type.Optional(
              Type.String({
                description: 'Company name, if the customer is a legal entity.',
                default: 'company-name',
              }),
            ),
            corporatePhone: Type.Optional(
              Type.String({
                description: 'Corporate phone number, if the customer is a legal entity.',
                default: '+551100988887777',
              }),
            ),
            document: Type.Optional(
              Type.String({
                description: 'Document number informed by the customer.',
                default: '123456789',
              }),
            ),
            documentType: Type.Optional(
              Type.String({
                description: 'Type of the document informed by the customer.',
                default: 'cpf',
              }),
            ),
            email: Type.Optional(
              Type.String({
                description: "Customer's email address.",
                default: 'customer@examplemail.com',
              }),
            ),
            firstName: Type.Optional(
              Type.String({ description: "Customer's first name.", default: 'first-name' }),
            ),
            isCorporate: Type.Optional(
              Type.Boolean({
                description: '`true` if the customer is a legal entity.',
                default: false,
              }),
            ),
            lastName: Type.Optional(
              Type.String({ description: "Customer's last name.", default: 'last-name' }),
            ),
            phone: Type.Optional(
              Type.String({ description: "Customer's phone number.", default: '+55110988887777' }),
            ),
            stateInscription: Type.Optional(
              Type.String({
                description: 'State inscription, if the customer is a legal entity.',
                default: '12345678',
              }),
            ),
            tradeName: Type.Optional(
              Type.String({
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
        items: Type.Array(
          Type.Object(
            {
              attachments: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Array containing information on attachments.',
                }),
              ),
              bundleItems: Type.Optional(
                Type.Array(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'Service identifier.', examples: ['id-example'] }),
                    ),
                    name: Type.Optional(
                      Type.String({ description: 'Service name.', examples: ['name-example'] }),
                    ),
                    price: Type.Optional(
                      Type.Integer({
                        description: 'Service price. The last two digits are the cents.',
                        examples: [199],
                      }),
                    ),
                    type: Type.Optional(
                      Type.String({ description: 'Service type.', examples: ['type-example'] }),
                    ),
                  }),
                  {
                    description:
                      'Information on services sold along with the SKU. Example: a gift package.',
                  },
                ),
              ),
              commission: Type.Optional(
                Type.Integer({ description: 'Comission.', examples: [10] }),
              ),
              freightCommission: Type.Optional(
                Type.Integer({ description: 'Freight comission', examples: [10] }),
              ),
              id: Type.String({ description: 'The SKU ID.', examples: ['123'] }),
              isGift: Type.Optional(
                Type.Boolean({
                  description: 'Indicates whether the order is a gift.',
                  default: false,
                }),
              ),
              itemAttachment: Type.Optional(
                Type.Object(
                  {
                    content: Type.Optional(
                      Type.String({
                        description:
                          'Content referring to the customization requested by the customer.',
                        examples: ['content-example'],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({ description: 'Attachment name.', examples: ['name-example'] }),
                    ),
                  },
                  { description: 'Item attachment.' },
                ),
              ),
              measurementUnit: Type.Optional(
                Type.String({ description: 'SKU measurement unit.', default: 'g' }),
              ),
              price: Type.Optional(
                Type.Integer({
                  description:
                    'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                  examples: [2499],
                }),
              ),
              priceTags: Type.Optional(
                Type.Array(
                  Type.Object({
                    identifier: Type.Optional(
                      Type.String({
                        description: 'Price tag identifier.',
                        default: '1234abc-5678b-1234c',
                      }),
                    ),
                    isPercentual: Type.Optional(
                      Type.Boolean({
                        description: '`true` if price tag value is applied through a percentage.',
                        default: false,
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'Price tag name.',
                        default: 'discount@name-1234abc-5678b-1234c',
                      }),
                    ),
                    rawValue: Type.Optional(
                      Type.Integer({ description: 'Price tag raw value.', default: -12 }),
                    ),
                    value: Type.Optional(
                      Type.Integer({ description: 'Price tag value.', default: -1200 }),
                    ),
                  }),
                  {
                    description:
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                  },
                ),
              ),
              quantity: Type.Integer({
                description:
                  'The quantity of items of this specific SKU in the cart to be simulated.',
                examples: [1],
              }),
              seller: Type.String({
                description:
                  'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                examples: ['1'],
              }),
              unitMultiplier: Type.Optional(
                Type.Integer({ description: 'SKU unit multiplier.', default: 1 }),
              ),
            },
            { examples: [{ id: '123456789', quantity: 1, seller: '1' }] },
          ),
          { description: "Array of objects containing information on each of the order's items." },
        ),
        marketingData: Type.Optional(
          Type.Object({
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
                description: 'utmi_campaign (internal utm)',
                default: 'utmi_campaign-exmaple',
              }),
            ),
            utmiPage: Type.Optional(
              Type.String({
                description: 'utmi_page (internal utm)',
                default: 'utmi_page-example',
              }),
            ),
            utmiPart: Type.Optional(
              Type.String({
                description: 'utmi_part (internal utm)',
                default: 'utmi_part-exmaple',
              }),
            ),
          }),
        ),
        openTextField: Type.Optional(
          Type.String({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
            default: 'open-text-example',
          }),
        ),
        paymentData: Type.Object(
          {
            giftCardMessages: Type.Optional(
              Type.Array(Type.Optional(Type.Any({ default: 'message-example' })), {
                description: 'Array of gift card messages.',
              }),
            ),
            giftCards: Type.Optional(
              Type.Array(
                Type.Object({
                  balance: Type.Optional(
                    Type.Integer({ description: 'Gift card balance.', examples: [500] }),
                  ),
                  id: Type.Optional(
                    Type.String({
                      description: 'Gift card ID.',
                      examples: ['1390324156495k195pmab4rall3di'],
                    }),
                  ),
                  inUse: Type.Optional(
                    Type.Boolean({
                      description: 'Indicates whether gift card is in use.',
                      examples: [true],
                    }),
                  ),
                  isSpecialCard: Type.Optional(
                    Type.Boolean({
                      description: 'Indicates whether gift card is special.',
                      examples: [false],
                    }),
                  ),
                  name: Type.Optional(
                    Type.String({ description: 'Gift card name.', examples: ['name-example'] }),
                  ),
                  redemptionCode: Type.String({
                    description: 'Gift card redemption code.',
                    examples: ['HYUO-TEZZ-QFFT-HTFR'],
                  }),
                  value: Type.Integer({ description: 'Gift card value.', examples: [500] }),
                }),
                { description: 'Gift card information, if it applies to the order.' },
              ),
            ),
            paymentSystems: Type.Optional(
              Type.Array(
                Type.Object({
                  description: Type.Optional(
                    Type.String({ description: 'Description.', default: 'description-example' }),
                  ),
                  groupName: Type.Optional(
                    Type.String({
                      description: 'Payment group name.',
                      examples: ['creditCardPaymentGroup'],
                    }),
                  ),
                  id: Type.Optional(
                    Type.Integer({ description: 'Payment system ID.', examples: [2] }),
                  ),
                  isCustom: Type.Optional(
                    Type.Boolean({
                      description: 'Indicates whether it is custom.',
                      default: false,
                    }),
                  ),
                  name: Type.Optional(
                    Type.String({ description: 'Payment system name.', examples: ['Visa'] }),
                  ),
                  requiresDocument: Type.Optional(
                    Type.Boolean({
                      description: 'Indicates whether a document is required.',
                      default: false,
                    }),
                  ),
                  selected: Type.Optional(
                    Type.Boolean({
                      description: 'Indicates whether this payment system has been selected.',
                      default: false,
                    }),
                  ),
                  stringId: Type.Optional(
                    Type.String({ description: 'String ID.', default: '12345abc' }),
                  ),
                  template: Type.Optional(
                    Type.String({
                      description: 'Template.',
                      default: 'creditCardPaymentGroup-template',
                    }),
                  ),
                  validator: Type.Optional(
                    Type.Object(
                      {
                        cardCodeMask: Type.Optional(
                          Type.String({ description: 'Card code mask.', examples: ['999'] }),
                        ),
                        cardCodeRegex: Type.Optional(
                          Type.String({
                            description: 'Card code regular expression.',
                            examples: ['[^0-9]'],
                          }),
                        ),
                        mask: Type.Optional(
                          Type.String({
                            description: 'Validator mask.',
                            examples: ['9999 9999 9999 9999'],
                          }),
                        ),
                        regex: Type.Optional(Type.String({ description: '', examples: ['^4'] })),
                        weights: Type.Optional(
                          Type.Array(Type.Integer(), {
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
            payments: Type.Array(
              Type.Object(
                {
                  accountId: Type.Optional(
                    Type.String({ description: 'Account ID.', default: 'accountID-example' }),
                  ),
                  bin: Type.Optional(Type.String({ description: 'Payment bin.', default: '2' })),
                  installments: Type.Optional(
                    Type.Integer({ description: 'Number of installments.', default: 2 }),
                  ),
                  paymentSystem: Type.Optional(
                    Type.String({ description: 'Payment system.', default: '12' }),
                  ),
                  referenceValue: Type.Optional(
                    Type.Integer({
                      description:
                        'Reference value for calculating interest rates, in case it applies.',
                      default: 16175,
                    }),
                  ),
                  value: Type.Optional(
                    Type.Integer({
                      description: 'Value including interest, in case it applies.',
                      default: 16175,
                    }),
                  ),
                },
                { description: '' },
              ),
              { description: 'Payment information.' },
            ),
            updateStatus: Type.Optional(
              Type.String({
                description:
                  'Indicates whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                default: 'updated',
              }),
            ),
          },
          { description: 'Payment infomation.' },
        ),
        salesAssociateData: Type.Optional(
          Type.Object(
            {
              salesAssociateId: Type.Optional(
                Type.String({
                  description:
                    'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
                  default: 'seller123',
                }),
              ),
            },
            { description: 'Sales Associate information.' },
          ),
        ),
        shippingData: Type.Object(
          {
            address: Type.Optional(
              Type.Object(
                {
                  addressId: Type.Optional(
                    Type.String({ description: 'Address ID.', default: 'Home' }),
                  ),
                  addressType: Type.Optional(
                    Type.String({
                      description:
                        'Type of address. For example, `Residential` or `Pickup`, among others.',
                      examples: ['residential'],
                    }),
                  ),
                  city: Type.Optional(
                    Type.String({
                      description: 'City of the shipping address.',
                      default: 'Rio de Janeiro',
                    }),
                  ),
                  complement: Type.Optional(
                    Type.String({
                      description: 'Complement to the shipping address in case it applies.',
                      default: '3rd floor',
                    }),
                  ),
                  country: Type.Optional(
                    Type.String({
                      description: 'Three letter ISO code of the country of the shipping address.',
                      default: 'BRA',
                    }),
                  ),
                  geoCoordinates: Type.Optional(
                    Type.Array(Type.Number({ examples: [-47.924747467041016] }), {
                      description:
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      default: [-47.924747467041016, -15.832582473754883],
                    }),
                  ),
                  neighborhood: Type.Optional(
                    Type.String({
                      description: 'Neighborhood of the shipping address.',
                      default: 'Botafogo',
                    }),
                  ),
                  number: Type.Optional(
                    Type.String({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                      default: '300',
                    }),
                  ),
                  postalCode: Type.Optional(
                    Type.String({ description: 'Postal Code.', default: '12345-000' }),
                  ),
                  receiverName: Type.Optional(
                    Type.String({
                      description: 'Name of the person who is going to receive the order.',
                      default: 'receiver-name',
                    }),
                  ),
                  reference: Type.Optional(
                    Type.String({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                      default: 'Grey building',
                    }),
                  ),
                  state: Type.Optional(
                    Type.String({
                      description: 'State of the shipping address.',
                      default: 'Rio de Janeiro',
                    }),
                  ),
                  street: Type.Optional(
                    Type.String({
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
            logisticsInfo: Type.Optional(
              Type.Array(
                Type.Object({
                  deliveryWindow: Type.Optional(
                    Type.Object(
                      {
                        endDateUtc: Type.Optional(
                          Type.String({
                            description: 'Delivery window ending day and time in UTC.',
                            default: '2021-07-13T23:59:59+00:00',
                          }),
                        ),
                        lisPrice: Type.Optional(
                          Type.Integer({ description: 'Delivery window list price.', default: 0 }),
                        ),
                        price: Type.Optional(
                          Type.Integer({ description: 'Delivery window price.', default: 0 }),
                        ),
                        startDateUtc: Type.Optional(
                          Type.String({
                            description: 'Delivery window starting day and time in UTC.',
                            default: '2021-07-13T00:00:00+00:00',
                          }),
                        ),
                        tax: Type.Optional(
                          Type.Integer({ description: 'Delivery window tax.', default: 0 }),
                        ),
                      },
                      {
                        description:
                          'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                      },
                    ),
                  ),
                  itemIndex: Type.Optional(
                    Type.Integer({
                      description: 'Index of the item in the `items` array, starting from 0.',
                      default: 0,
                    }),
                  ),
                  lockTTL: Type.Optional(
                    Type.String({
                      description: 'Logistics reservation waiting time.',
                      default: '8d',
                    }),
                  ),
                  price: Type.Optional(
                    Type.Integer({
                      description:
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                      default: 1099,
                    }),
                  ),
                  selectedSla: Type.Optional(
                    Type.String({ description: 'Selected shipping option', default: 'Express' }),
                  ),
                  shippingEstimate: Type.Optional(
                    Type.String({
                      description: 'Estimated time until delivery for the item.',
                      default: '7d',
                    }),
                  ),
                }),
                { description: 'Array of objects containing logistics information of each item.' },
              ),
            ),
            updateStatus: Type.Optional(
              Type.String({
                description:
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                default: 'updated',
              }),
            ),
          },
          { description: 'Shipping information.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/pickup-points',
    tbValidator(
      'query',
      Type.Object({
        geoCoordinates: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { default: [-47.924747467041016, -15.832582473754883] },
          ),
        ),
        postalCode: Type.Optional(Type.String({ default: '1234000' })),
        countryCode: Type.Optional(Type.String({ default: 'BRA' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/postal-code/:countryCode/:postalCode',
    tbValidator(
      'param',
      Type.Object({
        countryCode: Type.Optional(Type.String({ default: 'BRA' })),
        postalCode: Type.Optional(Type.String({ default: '1234000' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/profiles',
    tbValidator(
      'query',
      Type.Object({ email: Type.Optional(Type.String({ default: 'clark.kent@examplemail.com' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/regions/:regionId',
    tbValidator(
      'param',
      Type.Object({ regionId: Type.String({ examples: ['v2.1BB18CE648B5111D0933734ED83EC783'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        country: Type.Optional(Type.String({ default: 'BRA' })),
        postalCode: Type.Optional(Type.String({ default: '1234000' })),
        geoCoordinates: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { default: [-47.924747467041016, -15.832582473754883] },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/orderForm',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/orderForm',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', UpdateorderFormconfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', WaitingTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
