import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PriceChangeRequestSchema,
  SetsinglecustomfieldvalueRequestSchema,
  UpdateorderFormconfigurationRequestSchema,
  WaitingTimeSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/checkout/pub/gatewayCallback/:orderGroup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderGroup: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('123456789')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          cookie: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                'Vtex_CHKO_Auth=0e/RpYIEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=; CheckoutDataAccess=0e/PoiTEZu19BuwXB4tZ7eIGu9HT8vdUAHWQDHDpxMc=',
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceNewCart: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refreshOutdatedData: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientPreferencesData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('EN'))).annotate({
            description: 'Locale chosen by the shopper. Determines website language.',
          }),
          optinNewsLetter: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Indicates whether the shopper opted in to receive the store's news letter.",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientProfileData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateDocument: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('12345678000100')),
          ).annotate({ description: 'Corporate document, if the customer is a legal entity.' }),
          corporateName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('company-name')),
          ).annotate({ description: 'Company name, if the customer is a legal entity.' }),
          corporatePhone: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('+551100988887777')),
          ).annotate({ description: 'Corporate phone number, if the customer is a legal entity.' }),
          document: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('123456789')),
          ).annotate({ description: 'Document number informed by the customer.' }),
          documentType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('cpf')),
          ).annotate({ description: 'Type of the document informed by the customer.' }),
          email: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('customer@examplemail.com')),
          ).annotate({ description: "Customer's email address." }),
          firstName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('first-name')),
          ).annotate({ description: "Customer's first name." }),
          isCorporate: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: '`true` if the customer is a legal entity.' }),
          lastName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('last-name')),
          ).annotate({ description: "Customer's last name." }),
          phone: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('+55110988887777')),
          ).annotate({ description: "Customer's phone number." }),
          stateInscription: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('12345678')),
          ).annotate({ description: 'State inscription, if the customer is a legal entity.' }),
          tradeName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('trade-name')),
          ).annotate({ description: 'Trade name, if the customer is a legal entity.' }),
        }).annotate({ description: "Customer's profile information." }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/marketingData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coupon: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('free-shipping')),
          ).annotate({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          }),
          marketingTags: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(['tag1', 'tag2'])))
            .annotate({ description: 'Marketing tags.' }),
          utmCampaign: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Black friday')),
          ).annotate({ description: 'UTM campaign' }),
          utmMedium: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPC'))).annotate(
            { description: 'UTM medium.' },
          ),
          utmSource: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Facebook')),
          ).annotate({ description: 'UTM source.' }),
          utmiCampaign: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('utmi_campaign-exmaple')),
          ).annotate({ description: 'utmi_campaign (internal utm)' }),
          utmiPage: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('utmi_page-example')),
          ).annotate({ description: 'utmi_page (internal utm)' }),
          utmiPart: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('utmi_part-exmaple')),
          ).annotate({ description: 'utmi_part (internal utm)' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/merchantContextData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          salesAssociateData: Schema.Struct({
            salesAssociateId: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('seller123')),
            ).annotate({
              description:
                'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
            }),
          }).annotate({ description: 'Sales Associate information.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/paymentData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payments: Schema.Array(
            Schema.Struct({
              group: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('bankInvoicePaymentGroup')),
              ).annotate({ description: 'Payment system group.' }),
              hasDefaultBillingAddress: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  'Indicates whether billing address for this payment is the default address.',
              }),
              installments: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({ description: 'Selected number of installments.' }),
              installmentsInterestRate: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ description: "Installments' interest rate." }),
              installmentsValue: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({ description: 'Value of the installments.' }),
              paymentSystem: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({ description: 'Payment system ID.' }),
              paymentSystemName: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Boleto Bancário')),
              ).annotate({ description: 'Payment system name.' }),
              referenceValue: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
                .annotate({
                  description: 'Reference value used to calculate total order value with interest.',
                }),
              value: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
                .annotate({ description: 'Total value assigned to this payment.' }),
            }),
          ).annotate({
            description: 'Array with information on each payment chosen by the shopper.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/shippingData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clearAddressIfPostalCodeNotFound: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This field should be sent as `false` to prevent the address information from being filled in automatically based on the `postalCode` information.',
              jsonSchemaExamples: [false],
            }),
          ),
          logisticsInfo: Schema.Array(
            Schema.Struct({
              itemIndex: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({ description: 'Index of item in items array' }),
              selectedDeliveryChannel: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('delivery')),
              ).annotate({
                description:
                  'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
              }),
              selectedSla: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('normal')),
              ).annotate({ description: 'Selected SLA. For example, `"normal"` or `"express"`.' }),
            }),
          ).annotate({
            description:
              'Array with logistics information on each item of the `items` array in the `orderForm`.',
          }),
          selectedAddresses: Schema.Array(
            Schema.Struct({
              addressType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of address. For example, `Residential` or `Pickup`, among others.',
                  jsonSchemaExamples: ['residential'],
                }),
              ),
              city: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'City of the shipping address.',
                  jsonSchemaExamples: ['Rio de Janeiro'],
                }),
              ),
              complement: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Complement to the shipping address in case it applies.',
                  jsonSchemaExamples: ['3rd floor'],
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Three letter ISO code of the country of the shipping address.',
                  jsonSchemaExamples: ['BRA'],
                }),
              ),
              geoCoordinates: Schema.Array(
                Schema.Number.annotate({ jsonSchemaExamples: [-47.924747467041016] }),
              )
                .pipe(
                  Schema.withDecodingDefault(
                    Effect.succeed([-47.924747467041016, -15.832582473754883]),
                  ),
                )
                .annotate({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                }),
              neighborhood: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Neighborhood of the shipping address.',
                  jsonSchemaExamples: ['Botafogo'],
                }),
              ),
              number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                  jsonSchemaExamples: ['300'],
                }),
              ),
              postalCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Postal Code.',
                  jsonSchemaExamples: ['12345-000'],
                }),
              ),
              receiverName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the person who is going to receive the order.',
                  jsonSchemaExamples: ['receiver-name'],
                }),
              ),
              reference: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                  jsonSchemaExamples: ['Grey building'],
                }),
              ),
              state: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'State of the shipping address.',
                  jsonSchemaExamples: ['RJ'],
                }),
              ),
              street: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Street of the shipping address.',
                  jsonSchemaExamples: ['Praia de Botafogo'],
                }),
              ),
            }),
          ).annotate({ description: 'List of objects with addresses information.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/coupons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('freeshipping')),
          ).annotate({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orderFormId: Schema.String, appId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Here you must add the pairs of Field Name and Field Value.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String,
          appId: Schema.String,
          appFieldName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetsinglecustomfieldvalueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String,
          appId: Schema.String,
          appFieldName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId/installments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentSystem: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowedOutdatedData: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Unknown)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['paymentData']))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderItems: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({
                  description: 'The ID of the SKU in VTEX platform.',
                  jsonSchemaExamples: ['2005'],
                }),
                index: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The position of the item in the array.',
                  jsonSchemaExamples: [0],
                }),
                price: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Price of the item in cents. Send this value in case you want to make a bulk price change.',
                    jsonSchemaExamples: [1099],
                  }),
                ),
                quantity: Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'The quantity of the item (SKU) in the cart.',
                  jsonSchemaExamples: [3],
                }),
                seller: Schema.String.annotate({
                  description: 'The seller responsible for the SKU.',
                  jsonSchemaExamples: ['1'],
                }),
              }),
            ).annotate({
              description:
                'Array containing the cart items. Each object inside this array corresponds to a different item.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({})
          .pipe(Schema.withDecodingDefault(Effect.succeed({})))
          .annotate({ description: 'This object must be empty.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/update',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowedOutdatedData: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Unknown)),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['paymentData']))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderItems: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                index: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The position of the item in the array.',
                  jsonSchemaExamples: [0],
                }),
                quantity: Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'The quantity of the item in the cart.',
                  jsonSchemaExamples: [3],
                }),
              }),
            ).annotate({
              description:
                'Array containing the cart items. Each object inside this array corresponds to a different item.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
          itemIndex: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PriceChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/messages/clear',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({})
          .pipe(Schema.withDecodingDefault(Effect.succeed({})))
          .annotate({ description: 'This object must be empty.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/checkout/pub/orderForm/:orderFormId/profile',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignoreProfileData: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Indicates whether profile data should be ignored.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderFormId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interestValue: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Interest rate to be used in case it applies.' }),
          optinNewsLetter: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'True if the shopper opted to receive the newsletter.' }),
          referenceId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('41a22925298a4ddca95318131a25b000')),
          ).annotate({
            description:
              'ID of the `orderForm` corresponding to the cart from which to place the order. This is the same as the `orderFormId` parameter.',
          }),
          referenceValue: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(6800)))
            .annotate({
              description:
                'Reference value of the order for calculating interest if that is the case. Can be equal to the total value and does not separate cents. For example, $24.99 is represented `2499`.',
            }),
          savePersonalData: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "`true` if the shopper's data provided during checkout should be saved for future reference.",
          }),
          value: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(6800)))
            .annotate({
              description:
                'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForms/simulation',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RnbBehavior: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sc: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            country: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
                jsonSchemaExamples: ['BRA'],
              }),
            ),
            geoCoordinates: Schema.Array(
              Schema.Number.annotate({ jsonSchemaExamples: [-47.924747467041016] }),
            )
              .pipe(
                Schema.withDecodingDefault(
                  Effect.succeed([-47.924747467041016, -15.832582473754883]),
                ),
              )
              .annotate({
                description:
                  'Array containing two floats with geocoordinates, first longitude, then latitude.',
              }),
            items: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The SKU ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                  ),
                  quantity: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt32()).annotate({
                      description:
                        'The quantity of items of this specific SKU in the cart to be simulated.',
                      jsonSchemaExamples: [1],
                    }),
                  ),
                  seller: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                      jsonSchemaExamples: ['1'],
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array containing information about the SKUs inside the cart to be simulated.',
              }),
            ),
            postalCode: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Postal code.',
                jsonSchemaExamples: ['12345-000'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => ['id', 'quantity', 'seller'].every((key) => key in input)),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sc: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientProfileData: Schema.Struct({
            corporateDocument: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('12345678000100')),
            ).annotate({ description: 'Corporate document, if the customer is a legal entity.' }),
            corporateName: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('company-name')),
            ).annotate({ description: 'Company name, if the customer is a legal entity.' }),
            corporatePhone: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('+551100988887777')),
            ).annotate({
              description: 'Corporate phone number, if the customer is a legal entity.',
            }),
            document: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('123456789')),
            ).annotate({ description: 'Document number informed by the customer.' }),
            documentType: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('cpf')),
            ).annotate({ description: 'Type of the document informed by the customer.' }),
            email: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('customer@examplemail.com')),
            ).annotate({ description: "Customer's email address." }),
            firstName: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('first-name')),
            ).annotate({ description: "Customer's first name." }),
            isCorporate: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({ description: '`true` if the customer is a legal entity.' }),
            lastName: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('last-name')),
            ).annotate({ description: "Customer's last name." }),
            phone: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('+55110988887777')),
            ).annotate({ description: "Customer's phone number." }),
            stateInscription: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('12345678')),
            ).annotate({ description: 'State inscription, if the customer is a legal entity.' }),
            tradeName: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('trade-name')),
            ).annotate({ description: 'Trade name, if the customer is a legal entity.' }),
          }).annotate({
            description:
              "Customer's profile information. The `email` functions as a customer's ID.\n\r\n\rFor customers already in your database, sending only the email address is enough to register the order to the shopper’s existing account.\n\r\n\r> If the shopper exists in you database but is not logged in, sending other profile information along with the email will cause the platform to fail placing the order. This happens because this action is interpreted as an attempt to edit profile data, which is not possible unless the customer is logged in to the store.",
          }),
          items: Schema.Array(
            Schema.Struct({
              attachments: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Array containing information on attachments.',
                }),
              ),
              bundleItems: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Service identifier.',
                        jsonSchemaExamples: ['id-example'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Service name.',
                        jsonSchemaExamples: ['name-example'],
                      }),
                    ),
                    price: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Service price. The last two digits are the cents.',
                        jsonSchemaExamples: [199],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Service type.',
                        jsonSchemaExamples: ['type-example'],
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Information on services sold along with the SKU. Example: a gift package.',
                }),
              ),
              commission: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Comission.',
                  jsonSchemaExamples: [10],
                }),
              ),
              freightCommission: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Freight comission',
                  jsonSchemaExamples: [10],
                }),
              ),
              id: Schema.String.annotate({
                description: 'The SKU ID.',
                jsonSchemaExamples: ['123'],
              }),
              isGift: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Indicates whether the order is a gift.' }),
              itemAttachment: Schema.optionalKey(
                Schema.Struct({
                  content: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Content referring to the customization requested by the customer.',
                      jsonSchemaExamples: ['content-example'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Attachment name.',
                      jsonSchemaExamples: ['name-example'],
                    }),
                  ),
                }).annotate({ description: 'Item attachment.' }),
              ),
              measurementUnit: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('g')),
              ).annotate({ description: 'SKU measurement unit.' }),
              price: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                  jsonSchemaExamples: [2499],
                }),
              ),
              priceTags: Schema.Array(
                Schema.Struct({
                  identifier: Schema.String.pipe(
                    Schema.withDecodingDefault(Effect.succeed('1234abc-5678b-1234c')),
                  ).annotate({ description: 'Price tag identifier.' }),
                  isPercentual: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description: '`true` if price tag value is applied through a percentage.',
                  }),
                  name: Schema.String.pipe(
                    Schema.withDecodingDefault(Effect.succeed('discount@name-1234abc-5678b-1234c')),
                  ).annotate({ description: 'Price tag name.' }),
                  rawValue: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(-12)))
                    .annotate({ description: 'Price tag raw value.' }),
                  value: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(-1200)))
                    .annotate({ description: 'Price tag value.' }),
                }),
              ).annotate({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              }),
              quantity: Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'The quantity of items of this specific SKU in the cart to be simulated.',
                jsonSchemaExamples: [1],
              }),
              seller: Schema.String.annotate({
                description:
                  'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                jsonSchemaExamples: ['1'],
              }),
              unitMultiplier: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({ description: 'SKU unit multiplier.' }),
            }).annotate({ jsonSchemaExamples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
          ).annotate({
            description: "Array of objects containing information on each of the order's items.",
          }),
          marketingData: Schema.Struct({
            coupon: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('free-shipping')),
            ).annotate({
              description:
                'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
            }),
            utmCampaign: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Black friday')),
            ).annotate({ description: 'UTM campaign' }),
            utmMedium: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('CPC')),
            ).annotate({ description: 'UTM medium.' }),
            utmSource: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Facebook')),
            ).annotate({ description: 'UTM source.' }),
            utmiCampaign: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('utmi_campaign-exmaple')),
            ).annotate({ description: 'utmi_campaign (internal utm)' }),
            utmiPage: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('utmi_page-example')),
            ).annotate({ description: 'utmi_page (internal utm)' }),
            utmiPart: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('utmi_part-exmaple')),
            ).annotate({ description: 'utmi_part (internal utm)' }),
          }),
          openTextField: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('open-text-example')),
          ).annotate({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
          }),
          paymentData: Schema.Struct({
            giftCardMessages: Schema.Array(
              Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed('message-example'))),
            ).annotate({ description: 'Array of gift card messages.' }),
            giftCards: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  balance: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Gift card balance.',
                      jsonSchemaExamples: [500],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Gift card ID.',
                      jsonSchemaExamples: ['1390324156495k195pmab4rall3di'],
                    }),
                  ),
                  inUse: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether gift card is in use.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  isSpecialCard: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether gift card is special.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Gift card name.',
                      jsonSchemaExamples: ['name-example'],
                    }),
                  ),
                  redemptionCode: Schema.String.annotate({
                    description: 'Gift card redemption code.',
                    jsonSchemaExamples: ['HYUO-TEZZ-QFFT-HTFR'],
                  }),
                  value: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Gift card value.',
                    jsonSchemaExamples: [500],
                  }),
                }),
              ).annotate({ description: 'Gift card information, if it applies to the order.' }),
            ),
            paymentSystems: Schema.Array(
              Schema.Struct({
                description: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('description-example')),
                ).annotate({ description: 'Description.' }),
                groupName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Payment group name.',
                    jsonSchemaExamples: ['creditCardPaymentGroup'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Payment system ID.',
                    jsonSchemaExamples: [2],
                  }),
                ),
                isCustom: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Indicates whether it is custom.' }),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Payment system name.',
                    jsonSchemaExamples: ['Visa'],
                  }),
                ),
                requiresDocument: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Indicates whether a document is required.' }),
                selected: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description: 'Indicates whether this payment system has been selected.',
                }),
                stringId: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('12345abc')),
                ).annotate({ description: 'String ID.' }),
                template: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('creditCardPaymentGroup-template')),
                ).annotate({ description: 'Template.' }),
                validator: Schema.Struct({
                  cardCodeMask: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Card code mask.',
                      jsonSchemaExamples: ['999'],
                    }),
                  ),
                  cardCodeRegex: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Card code regular expression.',
                      jsonSchemaExamples: ['[^0-9]'],
                    }),
                  ),
                  mask: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Validator mask.',
                      jsonSchemaExamples: ['9999 9999 9999 9999'],
                    }),
                  ),
                  regex: Schema.optionalKey(
                    Schema.String.annotate({ description: '', jsonSchemaExamples: ['^4'] }),
                  ),
                  weights: Schema.Array(Schema.Number.check(Schema.isInt()))
                    .pipe(
                      Schema.withDecodingDefault(
                        Effect.succeed([2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2]),
                      ),
                    )
                    .annotate({ description: 'Weights.' }),
                }).annotate({ description: 'Payment system validator.' }),
              }),
            ).annotate({ description: 'Information on payment systems.' }),
            payments: Schema.Array(
              Schema.Struct({
                accountId: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('accountID-example')),
                ).annotate({ description: 'Account ID.' }),
                bin: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2'))).annotate({
                  description: 'Payment bin.',
                }),
                installments: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
                  .annotate({ description: 'Number of installments.' }),
                paymentSystem: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('12')),
                ).annotate({ description: 'Payment system.' }),
                referenceValue: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(16175)))
                  .annotate({
                    description:
                      'Reference value for calculating interest rates, in case it applies.',
                  }),
                value: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(16175)))
                  .annotate({ description: 'Value including interest, in case it applies.' }),
              }).annotate({ description: '' }),
            ).annotate({ description: 'Payment information.' }),
            updateStatus: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('updated')),
            ).annotate({
              description:
                'Indicates whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
            }),
          }).annotate({ description: 'Payment infomation.' }),
          salesAssociateData: Schema.Struct({
            salesAssociateId: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('seller123')),
            ).annotate({
              description:
                'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
            }),
          }).annotate({ description: 'Sales Associate information.' }),
          shippingData: Schema.Struct({
            address: Schema.Struct({
              addressId: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Home')),
              ).annotate({ description: 'Address ID.' }),
              addressType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Type of address. For example, `Residential` or `Pickup`, among others.',
                  jsonSchemaExamples: ['residential'],
                }),
              ),
              city: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Rio de Janeiro')),
              ).annotate({ description: 'City of the shipping address.' }),
              complement: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('3rd floor')),
              ).annotate({ description: 'Complement to the shipping address in case it applies.' }),
              country: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('BRA')),
              ).annotate({
                description: 'Three letter ISO code of the country of the shipping address.',
              }),
              geoCoordinates: Schema.Array(
                Schema.Number.annotate({ jsonSchemaExamples: [-47.924747467041016] }),
              )
                .pipe(
                  Schema.withDecodingDefault(
                    Effect.succeed([-47.924747467041016, -15.832582473754883]),
                  ),
                )
                .annotate({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                }),
              neighborhood: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Botafogo')),
              ).annotate({ description: 'Neighborhood of the shipping address.' }),
              number: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('300')),
              ).annotate({
                description: 'Number of the building, house or apartment in the shipping address.',
              }),
              postalCode: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('12345-000')),
              ).annotate({ description: 'Postal Code.' }),
              receiverName: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('receiver-name')),
              ).annotate({ description: 'Name of the person who is going to receive the order.' }),
              reference: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Grey building')),
              ).annotate({
                description:
                  'Complement that might help locate the shipping address more precisely in case of delivery.',
              }),
              state: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Rio de Janeiro')),
              ).annotate({ description: 'State of the shipping address.' }),
              street: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Praia de Botafogo')),
              ).annotate({ description: 'Street of the shipping address.' }),
            }).annotate({
              description:
                'Shipping address.\n\r\n\rFor customers already in your data base, it is enough to send this object only with an `addressId`, which you may obtain from a [Cart simulation request](https://developers.vtex.com/vtex-rest-api/reference/shopping-cart#cartsimulation), for example.',
            }),
            logisticsInfo: Schema.Array(
              Schema.Struct({
                deliveryWindow: Schema.Struct({
                  endDateUtc: Schema.String.pipe(
                    Schema.withDecodingDefault(Effect.succeed('2021-07-13T23:59:59+00:00')),
                  ).annotate({ description: 'Delivery window ending day and time in UTC.' }),
                  lisPrice: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ description: 'Delivery window list price.' }),
                  price: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ description: 'Delivery window price.' }),
                  startDateUtc: Schema.String.pipe(
                    Schema.withDecodingDefault(Effect.succeed('2021-07-13T00:00:00+00:00')),
                  ).annotate({ description: 'Delivery window starting day and time in UTC.' }),
                  tax: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ description: 'Delivery window tax.' }),
                }).annotate({
                  description:
                    'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                }),
                itemIndex: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                  .annotate({
                    description: 'Index of the item in the `items` array, starting from 0.',
                  }),
                lockTTL: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('8d')),
                ).annotate({ description: 'Logistics reservation waiting time.' }),
                price: Schema.Number.check(Schema.isInt())
                  .pipe(Schema.withDecodingDefault(Effect.succeed(1099)))
                  .annotate({
                    description:
                      "Shipping price for the item. Does not account for the whole order's shipping price.",
                  }),
                selectedSla: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('Express')),
                ).annotate({ description: 'Selected shipping option' }),
                shippingEstimate: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('7d')),
                ).annotate({ description: 'Estimated time until delivery for the item.' }),
              }),
            ).annotate({
              description: 'Array of objects containing logistics information of each item.',
            }),
            updateStatus: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('updated')),
            ).annotate({
              description:
                'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
            }),
          }).annotate({ description: 'Shipping information.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/pickup-points',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geoCoordinates: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .annotate({ jsonSchemaExamples: [-47.924747467041016] }),
              ),
            ),
          ).pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed([-47.924747467041016, -15.832582473754883]),
            ),
          ),
          postalCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234000'))),
          countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('BRA'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/postal-code/:countryCode/:postalCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('BRA'))),
          postalCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234000'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/profiles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('clark.kent@examplemail.com')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/regions/:regionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          regionId: Schema.String.annotate({
            jsonSchemaExamples: ['v2.1BB18CE648B5111D0933734ED83EC783'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('BRA'))),
          postalCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234000'))),
          geoCoordinates: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .annotate({ jsonSchemaExamples: [-47.924747467041016] }),
              ),
            ),
          ).pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed([-47.924747467041016, -15.832582473754883]),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/orderForm',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/orderForm',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateorderFormconfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WaitingTimeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
