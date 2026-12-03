import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PriceChangeRequestSchema,
  SetsinglecustomfieldvalueRequestSchema,
  UpdateorderFormconfigurationRequestSchema,
  WaitingTimeSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/checkout/pub/gatewayCallback/:orderGroup',
    sValidator('param', z.object({ orderGroup: z.string().default('123456789') })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
        cookie: z
          .string()
          .default(
            'Vtex_CHKO_Auth=0e/RpYIEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=; CheckoutDataAccess=0e/PoiTEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm',
    sValidator('query', z.object({ forceNewCart: z.stringbool().default(true).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId',
    sValidator(
      'param',
      z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'query',
      z.object({ refreshOutdatedData: z.stringbool().default(true).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientPreferencesData',
    sValidator('param', z.object({ orderFormId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        locale: z
          .string()
          .default('EN')
          .meta({ description: 'Locale chosen by the shopper. Determines website language.' })
          .exactOptional(),
        optinNewsLetter: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Indicates whether the shopper opted in to receive the store's news letter.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientProfileData',
    sValidator('param', z.object({ orderFormId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          corporateDocument: z
            .string()
            .default('12345678000100')
            .meta({ description: 'Corporate document, if the customer is a legal entity.' })
            .exactOptional(),
          corporateName: z
            .string()
            .default('company-name')
            .meta({ description: 'Company name, if the customer is a legal entity.' })
            .exactOptional(),
          corporatePhone: z
            .string()
            .default('+551100988887777')
            .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
            .exactOptional(),
          document: z
            .string()
            .default('123456789')
            .meta({ description: 'Document number informed by the customer.' }),
          documentType: z
            .string()
            .default('cpf')
            .meta({ description: 'Type of the document informed by the customer.' }),
          email: z
            .string()
            .default('customer@examplemail.com')
            .meta({ description: "Customer's email address." }),
          firstName: z
            .string()
            .default('first-name')
            .meta({ description: "Customer's first name." }),
          isCorporate: z
            .boolean()
            .default(false)
            .meta({ description: '`true` if the customer is a legal entity.' })
            .exactOptional(),
          lastName: z.string().default('last-name').meta({ description: "Customer's last name." }),
          phone: z
            .string()
            .default('+55110988887777')
            .meta({ description: "Customer's phone number." })
            .exactOptional(),
          stateInscription: z
            .string()
            .default('12345678')
            .meta({ description: 'State inscription, if the customer is a legal entity.' })
            .exactOptional(),
          tradeName: z
            .string()
            .default('trade-name')
            .meta({ description: 'Trade name, if the customer is a legal entity.' })
            .exactOptional(),
        })
        .meta({ description: "Customer's profile information." }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/marketingData',
    sValidator('param', z.object({ orderFormId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        coupon: z
          .string()
          .default('free-shipping')
          .meta({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          })
          .exactOptional(),
        marketingTags: z
          .array(z.string())
          .default(['tag1', 'tag2'])
          .meta({ description: 'Marketing tags.' })
          .exactOptional(),
        utmCampaign: z
          .string()
          .default('Black friday')
          .meta({ description: 'UTM campaign' })
          .exactOptional(),
        utmMedium: z.string().default('CPC').meta({ description: 'UTM medium.' }).exactOptional(),
        utmSource: z
          .string()
          .default('Facebook')
          .meta({ description: 'UTM source.' })
          .exactOptional(),
        utmiCampaign: z
          .string()
          .default('utmi_campaign-exmaple')
          .meta({ description: 'utmi_campaign (internal utm)' })
          .exactOptional(),
        utmiPage: z
          .string()
          .default('utmi_page-example')
          .meta({ description: 'utmi_page (internal utm)' })
          .exactOptional(),
        utmiPart: z
          .string()
          .default('utmi_part-exmaple')
          .meta({ description: 'utmi_part (internal utm)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/merchantContextData',
    sValidator('param', z.object({ orderFormId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        salesAssociateData: z
          .object({
            salesAssociateId: z
              .string()
              .default('seller123')
              .meta({
                description:
                  'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Sales Associate information.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/paymentData',
    sValidator('param', z.object({ orderFormId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        payments: z
          .array(
            z.object({
              group: z
                .string()
                .default('bankInvoicePaymentGroup')
                .meta({ description: 'Payment system group.' })
                .exactOptional(),
              hasDefaultBillingAddress: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Indicates whether billing address for this payment is the default address.',
                })
                .exactOptional(),
              installments: z
                .int()
                .default(1)
                .meta({ description: 'Selected number of installments.' })
                .exactOptional(),
              installmentsInterestRate: z
                .number()
                .default(0)
                .meta({ description: "Installments' interest rate." })
                .exactOptional(),
              installmentsValue: z
                .int()
                .default(1)
                .meta({ description: 'Value of the installments.' })
                .exactOptional(),
              paymentSystem: z
                .int()
                .default(1)
                .meta({ description: 'Payment system ID.' })
                .exactOptional(),
              paymentSystemName: z
                .string()
                .default('Boleto Bancário')
                .meta({ description: 'Payment system name.' })
                .exactOptional(),
              referenceValue: z
                .int()
                .default(100)
                .meta({
                  description: 'Reference value used to calculate total order value with interest.',
                })
                .exactOptional(),
              value: z
                .int()
                .default(100)
                .meta({ description: 'Total value assigned to this payment.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array with information on each payment chosen by the shopper.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/shippingData',
    sValidator('param', z.object({ orderFormId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clearAddressIfPostalCodeNotFound: z
          .boolean()
          .meta({
            description:
              'This field should be sent as `false` to prevent the address information from being filled in automatically based on the `postalCode` information.',
            examples: [false],
          })
          .exactOptional(),
        logisticsInfo: z
          .array(
            z.object({
              itemIndex: z
                .int()
                .default(0)
                .meta({ description: 'Index of item in items array' })
                .exactOptional(),
              selectedDeliveryChannel: z
                .string()
                .default('delivery')
                .meta({
                  description:
                    'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                })
                .exactOptional(),
              selectedSla: z
                .string()
                .default('normal')
                .meta({ description: 'Selected SLA. For example, `"normal"` or `"express"`.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array with logistics information on each item of the `items` array in the `orderForm`.',
          })
          .exactOptional(),
        selectedAddresses: z
          .array(
            z.object({
              addressType: z
                .string()
                .meta({
                  description:
                    'Type of address. For example, `Residential` or `Pickup`, among others.',
                  examples: ['residential'],
                })
                .exactOptional(),
              city: z
                .string()
                .meta({
                  description: 'City of the shipping address.',
                  examples: ['Rio de Janeiro'],
                })
                .exactOptional(),
              complement: z
                .string()
                .meta({
                  description: 'Complement to the shipping address in case it applies.',
                  examples: ['3rd floor'],
                })
                .exactOptional(),
              country: z
                .string()
                .meta({
                  description: 'Three letter ISO code of the country of the shipping address.',
                  examples: ['BRA'],
                })
                .exactOptional(),
              geoCoordinates: z
                .array(z.number().meta({ examples: [-47.924747467041016] }))
                .default([-47.924747467041016, -15.832582473754883])
                .meta({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                })
                .exactOptional(),
              neighborhood: z
                .string()
                .meta({
                  description: 'Neighborhood of the shipping address.',
                  examples: ['Botafogo'],
                })
                .exactOptional(),
              number: z
                .string()
                .meta({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                  examples: ['300'],
                })
                .exactOptional(),
              postalCode: z
                .string()
                .meta({ description: 'Postal Code.', examples: ['12345-000'] })
                .exactOptional(),
              receiverName: z
                .string()
                .meta({
                  description: 'Name of the person who is going to receive the order.',
                  examples: ['receiver-name'],
                })
                .exactOptional(),
              reference: z
                .string()
                .meta({
                  description:
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                  examples: ['Grey building'],
                })
                .exactOptional(),
              state: z
                .string()
                .meta({ description: 'State of the shipping address.', examples: ['RJ'] })
                .exactOptional(),
              street: z
                .string()
                .meta({
                  description: 'Street of the shipping address.',
                  examples: ['Praia de Botafogo'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of objects with addresses information.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/coupons',
    sValidator(
      'param',
      z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        text: z
          .string()
          .default('freeshipping')
          .meta({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId',
    sValidator('param', z.object({ orderFormId: z.string(), appId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.any().meta({ description: 'Here you must add the pairs of Field Name and Field Value.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    sValidator(
      'param',
      z.object({ orderFormId: z.string(), appId: z.string(), appFieldName: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SetsinglecustomfieldvalueRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    sValidator(
      'param',
      z.object({ orderFormId: z.string(), appId: z.string(), appFieldName: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId/installments',
    sValidator('param', z.object({ orderFormId: z.string() })),
    sValidator(
      'query',
      z.object({
        paymentSystem: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items',
    sValidator(
      'param',
      z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'query',
      z.object({
        allowedOutdatedData: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .default(['paymentData'])
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        orderItems: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'The ID of the SKU in VTEX platform.', examples: ['2005'] }),
              index: z
                .int()
                .meta({ description: 'The position of the item in the array.', examples: [0] }),
              price: z
                .int()
                .meta({
                  description:
                    'Price of the item in cents. Send this value in case you want to make a bulk price change.',
                  examples: [1099],
                })
                .exactOptional(),
              quantity: z
                .int32()
                .meta({
                  description: 'The quantity of the item (SKU) in the cart.',
                  examples: [3],
                }),
              seller: z
                .string()
                .meta({ description: 'The seller responsible for the SKU.', examples: ['1'] }),
            }),
          )
          .meta({
            description:
              'Array containing the cart items. Each object inside this array corresponds to a different item.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/removeAll',
    sValidator(
      'param',
      z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({}).default({}).meta({ description: 'This object must be empty.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/update',
    sValidator(
      'param',
      z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'query',
      z.object({
        allowedOutdatedData: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .default(['paymentData'])
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        orderItems: z
          .array(
            z.object({
              index: z
                .int()
                .meta({ description: 'The position of the item in the array.', examples: [0] }),
              quantity: z
                .int32()
                .meta({ description: 'The quantity of the item in the cart.', examples: [3] }),
            }),
          )
          .meta({
            description:
              'Array containing the cart items. Each object inside this array corresponds to a different item.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/items/:itemIndex/price',
    sValidator(
      'param',
      z.object({
        orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a'),
        itemIndex: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', PriceChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/messages/clear',
    sValidator(
      'param',
      z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({}).default({}).meta({ description: 'This object must be empty.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/checkout/pub/orderForm/:orderFormId/profile',
    sValidator(
      'param',
      z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        ignoreProfileData: z
          .boolean()
          .default(false)
          .meta({ description: 'Indicates whether profile data should be ignored.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/transaction',
    sValidator(
      'param',
      z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        interestValue: z
          .int()
          .default(0)
          .meta({ description: 'Interest rate to be used in case it applies.' }),
        optinNewsLetter: z
          .boolean()
          .default(false)
          .meta({ description: 'True if the shopper opted to receive the newsletter.' })
          .exactOptional(),
        referenceId: z
          .string()
          .default('41a22925298a4ddca95318131a25b000')
          .meta({
            description:
              'ID of the `orderForm` corresponding to the cart from which to place the order. This is the same as the `orderFormId` parameter.',
          }),
        referenceValue: z
          .int()
          .default(6800)
          .meta({
            description:
              'Reference value of the order for calculating interest if that is the case. Can be equal to the total value and does not separate cents. For example, $24.99 is represented `2499`.',
          }),
        savePersonalData: z
          .boolean()
          .default(false)
          .meta({
            description:
              "`true` if the shopper's data provided during checkout should be saved for future reference.",
          })
          .exactOptional(),
        value: z
          .int()
          .default(6800)
          .meta({
            description:
              'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForms/simulation',
    sValidator(
      'query',
      z.object({
        RnbBehavior: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .looseObject({
          country: z
            .string()
            .meta({
              description:
                'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
              examples: ['BRA'],
            })
            .exactOptional(),
          geoCoordinates: z
            .array(z.number().meta({ examples: [-47.924747467041016] }))
            .default([-47.924747467041016, -15.832582473754883])
            .meta({
              description:
                'Array containing two floats with geocoordinates, first longitude, then latitude.',
            })
            .exactOptional(),
          items: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'The SKU ID.', examples: ['1'] })
                  .exactOptional(),
                quantity: z
                  .int32()
                  .meta({
                    description:
                      'The quantity of items of this specific SKU in the cart to be simulated.',
                    examples: [1],
                  })
                  .exactOptional(),
                seller: z
                  .string()
                  .meta({
                    description:
                      'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                    examples: ['1'],
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array containing information about the SKUs inside the cart to be simulated.',
            })
            .exactOptional(),
          postalCode: z
            .string()
            .meta({ description: 'Postal code.', examples: ['12345-000'] })
            .exactOptional(),
        })
        .refine((val) => ['id', 'quantity', 'seller'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orders',
    sValidator(
      'query',
      z.object({
        sc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .default('12345678000100')
              .meta({ description: 'Corporate document, if the customer is a legal entity.' })
              .exactOptional(),
            corporateName: z
              .string()
              .default('company-name')
              .meta({ description: 'Company name, if the customer is a legal entity.' })
              .exactOptional(),
            corporatePhone: z
              .string()
              .default('+551100988887777')
              .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
              .exactOptional(),
            document: z
              .string()
              .default('123456789')
              .meta({ description: 'Document number informed by the customer.' })
              .exactOptional(),
            documentType: z
              .string()
              .default('cpf')
              .meta({ description: 'Type of the document informed by the customer.' })
              .exactOptional(),
            email: z
              .string()
              .default('customer@examplemail.com')
              .meta({ description: "Customer's email address." }),
            firstName: z
              .string()
              .default('first-name')
              .meta({ description: "Customer's first name." })
              .exactOptional(),
            isCorporate: z
              .boolean()
              .default(false)
              .meta({ description: '`true` if the customer is a legal entity.' })
              .exactOptional(),
            lastName: z
              .string()
              .default('last-name')
              .meta({ description: "Customer's last name." })
              .exactOptional(),
            phone: z
              .string()
              .default('+55110988887777')
              .meta({ description: "Customer's phone number." })
              .exactOptional(),
            stateInscription: z
              .string()
              .default('12345678')
              .meta({ description: 'State inscription, if the customer is a legal entity.' })
              .exactOptional(),
            tradeName: z
              .string()
              .default('trade-name')
              .meta({ description: 'Trade name, if the customer is a legal entity.' })
              .exactOptional(),
          })
          .meta({
            description:
              "Customer's profile information. The `email` functions as a customer's ID.\n\r\n\rFor customers already in your database, sending only the email address is enough to register the order to the shopper’s existing account.\n\r\n\r> If the shopper exists in you database but is not logged in, sending other profile information along with the email will cause the platform to fail placing the order. This happens because this action is interpreted as an attempt to edit profile data, which is not possible unless the customer is logged in to the store.",
          }),
        items: z
          .array(
            z
              .object({
                attachments: z
                  .array(z.string())
                  .meta({ description: 'Array containing information on attachments.' })
                  .exactOptional(),
                bundleItems: z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({ description: 'Service identifier.', examples: ['id-example'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'Service name.', examples: ['name-example'] })
                        .exactOptional(),
                      price: z
                        .int()
                        .meta({
                          description: 'Service price. The last two digits are the cents.',
                          examples: [199],
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ description: 'Service type.', examples: ['type-example'] })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Information on services sold along with the SKU. Example: a gift package.',
                  })
                  .exactOptional(),
                commission: z
                  .int()
                  .meta({ description: 'Comission.', examples: [10] })
                  .exactOptional(),
                freightCommission: z
                  .int()
                  .meta({ description: 'Freight comission', examples: [10] })
                  .exactOptional(),
                id: z.string().meta({ description: 'The SKU ID.', examples: ['123'] }),
                isGift: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Indicates whether the order is a gift.' })
                  .exactOptional(),
                itemAttachment: z
                  .object({
                    content: z
                      .string()
                      .meta({
                        description:
                          'Content referring to the customization requested by the customer.',
                        examples: ['content-example'],
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Attachment name.', examples: ['name-example'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Item attachment.' })
                  .exactOptional(),
                measurementUnit: z
                  .string()
                  .default('g')
                  .meta({ description: 'SKU measurement unit.' })
                  .exactOptional(),
                price: z
                  .int()
                  .meta({
                    description:
                      'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                    examples: [2499],
                  })
                  .exactOptional(),
                priceTags: z
                  .array(
                    z.object({
                      identifier: z
                        .string()
                        .default('1234abc-5678b-1234c')
                        .meta({ description: 'Price tag identifier.' })
                        .exactOptional(),
                      isPercentual: z
                        .boolean()
                        .default(false)
                        .meta({
                          description: '`true` if price tag value is applied through a percentage.',
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .default('discount@name-1234abc-5678b-1234c')
                        .meta({ description: 'Price tag name.' })
                        .exactOptional(),
                      rawValue: z
                        .int()
                        .default(-12)
                        .meta({ description: 'Price tag raw value.' })
                        .exactOptional(),
                      value: z
                        .int()
                        .default(-1200)
                        .meta({ description: 'Price tag value.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                  })
                  .exactOptional(),
                quantity: z
                  .int32()
                  .meta({
                    description:
                      'The quantity of items of this specific SKU in the cart to be simulated.',
                    examples: [1],
                  }),
                seller: z
                  .string()
                  .meta({
                    description:
                      'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                    examples: ['1'],
                  }),
                unitMultiplier: z
                  .int()
                  .default(1)
                  .meta({ description: 'SKU unit multiplier.' })
                  .exactOptional(),
              })
              .meta({ examples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
          )
          .meta({
            description: "Array of objects containing information on each of the order's items.",
          }),
        marketingData: z
          .object({
            coupon: z
              .string()
              .default('free-shipping')
              .meta({
                description:
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              })
              .exactOptional(),
            utmCampaign: z
              .string()
              .default('Black friday')
              .meta({ description: 'UTM campaign' })
              .exactOptional(),
            utmMedium: z
              .string()
              .default('CPC')
              .meta({ description: 'UTM medium.' })
              .exactOptional(),
            utmSource: z
              .string()
              .default('Facebook')
              .meta({ description: 'UTM source.' })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .default('utmi_campaign-exmaple')
              .meta({ description: 'utmi_campaign (internal utm)' })
              .exactOptional(),
            utmiPage: z
              .string()
              .default('utmi_page-example')
              .meta({ description: 'utmi_page (internal utm)' })
              .exactOptional(),
            utmiPart: z
              .string()
              .default('utmi_part-exmaple')
              .meta({ description: 'utmi_part (internal utm)' })
              .exactOptional(),
          })
          .exactOptional(),
        openTextField: z
          .string()
          .default('open-text-example')
          .meta({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
          })
          .exactOptional(),
        paymentData: z
          .object({
            giftCardMessages: z
              .array(z.any().default('message-example'))
              .meta({ description: 'Array of gift card messages.' })
              .exactOptional(),
            giftCards: z
              .array(
                z.object({
                  balance: z
                    .int()
                    .meta({ description: 'Gift card balance.', examples: [500] })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'Gift card ID.',
                      examples: ['1390324156495k195pmab4rall3di'],
                    })
                    .exactOptional(),
                  inUse: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether gift card is in use.',
                      examples: [true],
                    })
                    .exactOptional(),
                  isSpecialCard: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether gift card is special.',
                      examples: [false],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Gift card name.', examples: ['name-example'] })
                    .exactOptional(),
                  redemptionCode: z
                    .string()
                    .meta({
                      description: 'Gift card redemption code.',
                      examples: ['HYUO-TEZZ-QFFT-HTFR'],
                    }),
                  value: z.int().meta({ description: 'Gift card value.', examples: [500] }),
                }),
              )
              .meta({ description: 'Gift card information, if it applies to the order.' })
              .exactOptional(),
            paymentSystems: z
              .array(
                z.object({
                  description: z
                    .string()
                    .default('description-example')
                    .meta({ description: 'Description.' })
                    .exactOptional(),
                  groupName: z
                    .string()
                    .meta({
                      description: 'Payment group name.',
                      examples: ['creditCardPaymentGroup'],
                    })
                    .exactOptional(),
                  id: z
                    .int()
                    .meta({ description: 'Payment system ID.', examples: [2] })
                    .exactOptional(),
                  isCustom: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Indicates whether it is custom.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Payment system name.', examples: ['Visa'] })
                    .exactOptional(),
                  requiresDocument: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Indicates whether a document is required.' })
                    .exactOptional(),
                  selected: z
                    .boolean()
                    .default(false)
                    .meta({
                      description: 'Indicates whether this payment system has been selected.',
                    })
                    .exactOptional(),
                  stringId: z
                    .string()
                    .default('12345abc')
                    .meta({ description: 'String ID.' })
                    .exactOptional(),
                  template: z
                    .string()
                    .default('creditCardPaymentGroup-template')
                    .meta({ description: 'Template.' })
                    .exactOptional(),
                  validator: z
                    .object({
                      cardCodeMask: z
                        .string()
                        .meta({ description: 'Card code mask.', examples: ['999'] })
                        .exactOptional(),
                      cardCodeRegex: z
                        .string()
                        .meta({
                          description: 'Card code regular expression.',
                          examples: ['[^0-9]'],
                        })
                        .exactOptional(),
                      mask: z
                        .string()
                        .meta({ description: 'Validator mask.', examples: ['9999 9999 9999 9999'] })
                        .exactOptional(),
                      regex: z
                        .string()
                        .meta({ description: '', examples: ['^4'] })
                        .exactOptional(),
                      weights: z
                        .array(z.int())
                        .default([2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2])
                        .meta({ description: 'Weights.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Payment system validator.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information on payment systems.' })
              .exactOptional(),
            payments: z
              .array(
                z
                  .object({
                    accountId: z
                      .string()
                      .default('accountID-example')
                      .meta({ description: 'Account ID.' })
                      .exactOptional(),
                    bin: z
                      .string()
                      .default('2')
                      .meta({ description: 'Payment bin.' })
                      .exactOptional(),
                    installments: z
                      .int()
                      .default(2)
                      .meta({ description: 'Number of installments.' }),
                    paymentSystem: z
                      .string()
                      .default('12')
                      .meta({ description: 'Payment system.' }),
                    referenceValue: z
                      .int()
                      .default(16175)
                      .meta({
                        description:
                          'Reference value for calculating interest rates, in case it applies.',
                      }),
                    value: z
                      .int()
                      .default(16175)
                      .meta({ description: 'Value including interest, in case it applies.' }),
                  })
                  .meta({ description: '' }),
              )
              .meta({ description: 'Payment information.' }),
            updateStatus: z
              .string()
              .default('updated')
              .meta({
                description:
                  'Indicates whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
              })
              .exactOptional(),
          })
          .meta({ description: 'Payment infomation.' }),
        salesAssociateData: z
          .object({
            salesAssociateId: z
              .string()
              .default('seller123')
              .meta({
                description:
                  'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Sales Associate information.' })
          .exactOptional(),
        shippingData: z
          .object({
            address: z
              .object({
                addressId: z
                  .string()
                  .default('Home')
                  .meta({ description: 'Address ID.' })
                  .exactOptional(),
                addressType: z
                  .string()
                  .meta({
                    description:
                      'Type of address. For example, `Residential` or `Pickup`, among others.',
                    examples: ['residential'],
                  })
                  .exactOptional(),
                city: z
                  .string()
                  .default('Rio de Janeiro')
                  .meta({ description: 'City of the shipping address.' })
                  .exactOptional(),
                complement: z
                  .string()
                  .default('3rd floor')
                  .meta({ description: 'Complement to the shipping address in case it applies.' })
                  .exactOptional(),
                country: z
                  .string()
                  .default('BRA')
                  .meta({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  })
                  .exactOptional(),
                geoCoordinates: z
                  .array(z.number().meta({ examples: [-47.924747467041016] }))
                  .default([-47.924747467041016, -15.832582473754883])
                  .meta({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  })
                  .exactOptional(),
                neighborhood: z
                  .string()
                  .default('Botafogo')
                  .meta({ description: 'Neighborhood of the shipping address.' })
                  .exactOptional(),
                number: z
                  .string()
                  .default('300')
                  .meta({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  })
                  .exactOptional(),
                postalCode: z
                  .string()
                  .default('12345-000')
                  .meta({ description: 'Postal Code.' })
                  .exactOptional(),
                receiverName: z
                  .string()
                  .default('receiver-name')
                  .meta({ description: 'Name of the person who is going to receive the order.' })
                  .exactOptional(),
                reference: z
                  .string()
                  .default('Grey building')
                  .meta({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .default('Rio de Janeiro')
                  .meta({ description: 'State of the shipping address.' })
                  .exactOptional(),
                street: z
                  .string()
                  .default('Praia de Botafogo')
                  .meta({ description: 'Street of the shipping address.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Shipping address.\n\r\n\rFor customers already in your data base, it is enough to send this object only with an `addressId`, which you may obtain from a [Cart simulation request](https://developers.vtex.com/vtex-rest-api/reference/shopping-cart#cartsimulation), for example.',
              })
              .exactOptional(),
            logisticsInfo: z
              .array(
                z.object({
                  deliveryWindow: z
                    .object({
                      endDateUtc: z
                        .string()
                        .default('2021-07-13T23:59:59+00:00')
                        .meta({ description: 'Delivery window ending day and time in UTC.' })
                        .exactOptional(),
                      lisPrice: z
                        .int()
                        .default(0)
                        .meta({ description: 'Delivery window list price.' })
                        .exactOptional(),
                      price: z
                        .int()
                        .default(0)
                        .meta({ description: 'Delivery window price.' })
                        .exactOptional(),
                      startDateUtc: z
                        .string()
                        .default('2021-07-13T00:00:00+00:00')
                        .meta({ description: 'Delivery window starting day and time in UTC.' })
                        .exactOptional(),
                      tax: z
                        .int()
                        .default(0)
                        .meta({ description: 'Delivery window tax.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                    })
                    .exactOptional(),
                  itemIndex: z
                    .int()
                    .default(0)
                    .meta({
                      description: 'Index of the item in the `items` array, starting from 0.',
                    }),
                  lockTTL: z
                    .string()
                    .default('8d')
                    .meta({ description: 'Logistics reservation waiting time.' })
                    .exactOptional(),
                  price: z
                    .int()
                    .default(1099)
                    .meta({
                      description:
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                    }),
                  selectedSla: z
                    .string()
                    .default('Express')
                    .meta({ description: 'Selected shipping option' }),
                  shippingEstimate: z
                    .string()
                    .default('7d')
                    .meta({ description: 'Estimated time until delivery for the item.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array of objects containing logistics information of each item.',
              })
              .exactOptional(),
            updateStatus: z
              .string()
              .default('updated')
              .meta({
                description:
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
              })
              .exactOptional(),
          })
          .meta({ description: 'Shipping information.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/pickup-points',
    sValidator(
      'query',
      z.object({
        geoCoordinates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({ examples: [-47.924747467041016] }),
            ),
          )
          .default([-47.924747467041016, -15.832582473754883])
          .exactOptional(),
        postalCode: z.string().default('1234000').exactOptional(),
        countryCode: z.string().default('BRA').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/postal-code/:countryCode/:postalCode',
    sValidator(
      'param',
      z.object({
        countryCode: z.string().default('BRA'),
        postalCode: z.string().default('1234000'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/profiles',
    sValidator('query', z.object({ email: z.string().default('clark.kent@examplemail.com') })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/regions/:regionId',
    sValidator(
      'param',
      z.object({
        regionId: z.string().meta({ examples: ['v2.1BB18CE648B5111D0933734ED83EC783'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        country: z.string().default('BRA'),
        postalCode: z.string().default('1234000').exactOptional(),
        geoCoordinates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({ examples: [-47.924747467041016] }),
            ),
          )
          .default([-47.924747467041016, -15.832582473754883])
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/orderForm',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/orderForm',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', UpdateorderFormconfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', WaitingTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
