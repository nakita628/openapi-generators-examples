import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The SKU ID.' }),
  quantity: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The quantity of items of this specific SKU in the cart to be simulated.',
  }),
  seller: Schema.String.annotate({
    description:
      'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
  }),
}).annotate({ jsonSchemaExamples: [{ id: '{{skuId}}', quantity: 1, seller: '1' }] })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const OrderFormSimulationRequestSchema = Schema.Struct({
  country: Schema.String,
  items: Schema.Array(ItemSchema).annotate({
    description: 'Array containing information about the SKUs inside the cart to be simulated.',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      country: '{{countryCode-ISO-3-digits}}',
      items: [{ id: '{{skuId}}', quantity: 1, seller: '1' }],
    },
  ],
})

export type OrderFormSimulationRequest = Schema.Schema.Type<typeof OrderFormSimulationRequestSchema>

export const PaymentConfigurationSchema = Schema.Struct({
  allowInstallmentsMerge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "By default (when `false`), on a multi-seller purchase is on the run, a simple intersection with installments options configured by every seller will be available. When `true`, this option allows a more complex but flexible installment option, since it considers max installments of every seller configuration, even if those don't match. Installment values ​​may not be equal in this case.",
    }),
  ),
  requiresAuthenticationForPreAuthorizedPaymentOption: Schema.Boolean.annotate({
    description: 'Determines whether pre-authorized payments require authentication',
  }),
}).annotate({
  description: 'Payment Configuration object',
  jsonSchemaExamples: [
    { allowInstallmentsMerge: false, requiresAuthenticationForPreAuthorizedPaymentOption: false },
  ],
})

export type PaymentConfiguration = Schema.Schema.Type<typeof PaymentConfigurationSchema>

export const PriceChangeRequestSchema = Schema.Struct({
  price: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The new price of the item.',
  }),
}).annotate({ jsonSchemaExamples: [{ price: 10000 }] })

export type PriceChangeRequest = Schema.Schema.Type<typeof PriceChangeRequestSchema>

export const SetsinglecustomfieldvalueRequestSchema = Schema.Struct({
  value: Schema.String.annotate({
    description: 'The value you want to set to the specified field.',
  }),
})

export type SetsinglecustomfieldvalueRequest = Schema.Schema.Type<
  typeof SetsinglecustomfieldvalueRequestSchema
>

export const UpdateorderFormconfigurationRequestSchema = Schema.Struct({
  allowManualPrice: Schema.NullOr(Schema.Boolean).annotate({
    description: 'Allows the editing of SKU prices right in the cart.',
  }),
  allowMultipleDeliveries: Schema.NullOr(Schema.Boolean).annotate({
    description:
      'On the same purchase, allows the selection of items from multiple delivery channels.',
  }),
  apps: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        fields: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['birthdayField'] })).annotate({
            description: 'Array of fields available to the app.',
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'App ID.', jsonSchemaExamples: ['birthdayApp'] }),
        ),
        major: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'App major version.',
            jsonSchemaExamples: [1],
          }),
        ),
      }),
    ),
  ).annotate({ description: 'Array of objects containing Apps configuration information.' }),
  decimalDigitsPrecision: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of price digits.',
  }),
  maskFirstPurchaseData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Allows, on a first purchase, masking client's data. It could be useful when a shared cart is used and the client doesn't want to share its data.",
    }),
  ),
  maxNumberOfWhiteLabelSellers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Allows the input of a limit of white label sellers involved on the cart.',
    }),
  ),
  minimumQuantityAccumulatedForItems: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Minimum SKU quantity by cart.',
  }),
  minimumValueAccumulated: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Minimum cart value.',
  }),
  paymentConfiguration: PaymentConfigurationSchema,
  paymentSystemToCheckFirstInstallment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you want to apply a first installment discount to a particular payment system, set this field to that payment system's ID. Learn more: [Configuring a discount for orders prepaid in full](https://help.vtex.com/en/tutorial/configurar-desconto-de-preco-a-vista--7Lfcj9Wb5dpYfA2gKkACIt).",
      jsonSchemaExamples: ['6'],
    }),
  ),
  recaptchaValidation: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('vtexCriteria')),
  ).annotate({
    description:
      'Configures reCAPTCHA validation for the account, defining in which situations the shopper will be prompted to validate a purchase with reCAPTCHA. Learn more about [reCAPTCHA validation for VTEX stores](https://help.vtex.com/tutorial/recaptcha-no-checkout--18Te3oDd7f4qcjKu9jhNzP)\n\r\n\rPossible values are:\n\r- `"never"`: no purchases are validated with reCAPTCHA.\n\r- `"always"`: every purchase is validated with reCAPTCHA.\n\r- `"vtexCriteria"`: only some purchases are validated with reCAPTCHA in order to minimize friction and improve shopping experience. VTEX’s algorithm determines which sessions are trustworthy and which should be validated with reCAPTCHA. This is the recommended option.',
  }),
  taxConfiguration: Schema.NullOr(
    Schema.Struct({
      appId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Custom data ID sent to the tax system.' }),
      ),
      authorizationHeader: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Authorization header.' }),
      ),
      url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Endpoint URL.' }),
      ),
    }),
  ).annotate({ description: 'External tax service configuration.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      allowManualPrice: null,
      allowMultipleDeliveries: null,
      apps: null,
      decimalDigitsPrecision: 2,
      minimumQuantityAccumulatedForItems: 1,
      minimumValueAccumulated: null,
      paymentConfiguration: { requiresAuthenticationForPreAuthorizedPaymentOption: false },
      taxConfiguration: null,
    },
  ],
})

export type UpdateorderFormconfigurationRequest = Schema.Schema.Type<
  typeof UpdateorderFormconfigurationRequestSchema
>

export const WaitingTimeSchema = Schema.Struct({
  waitingTime: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
  }),
})

export type WaitingTime = Schema.Schema.Type<typeof WaitingTimeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiCheckoutPubGatewayCallbackOrderGroupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderGroup: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('123456789'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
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
})

export const getApiCheckoutPubOrderFormHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiCheckoutPubOrderFormOrderFormIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Struct({
        locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('EN'))).annotate({
          description: 'Locale chosen by the shopper. Determines website language.',
        }),
        optinNewsLetter: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description: "Indicates whether the shopper opted in to receive the store's news letter.",
        }),
      }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Unknown),
  })

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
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
  })

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
      utmMedium: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPC'))).annotate({
        description: 'UTM medium.',
      }),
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
})

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        salesAssociateId: Schema.optionalKey(
          Schema.String.annotate({ description: 'Sales Associate (Seller) identification code.' }),
        ),
      }),
    ),
  })

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
      ).annotate({ description: 'Array with information on each payment chosen by the shopper.' }),
    }),
  ),
})

export const postApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
              description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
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
              description: 'Number of the building, house or apartment in the shipping address.',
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
})

export const postApiCheckoutPubOrderFormOrderFormIdCouponsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('freeshipping'))).annotate(
        {
          description:
            'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        },
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowManualPrice: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Permission to modify item price manually.' }),
      ),
      availableAccounts: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Available accounts.' }),
      ),
      availableAddresses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            addressId: Schema.optionalKey(Schema.String.annotate({ description: 'Address ID.' })),
            addressType: Schema.optionalKey(
              Schema.String.annotate({ description: 'Address type.' }),
            ),
            city: Schema.optionalKey(
              Schema.String.annotate({ description: 'City of the address.' }),
            ),
            complement: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Complement to the address.' }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Country of the address. ISO three-letter code.',
              }),
            ),
            geoCoordinates: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'Array containing two floats with geocoordinates, first longitude, then latitude.',
              }),
            ),
            isDisposable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether address is disposable.' }),
            ),
            neighborhood: Schema.optionalKey(
              Schema.String.annotate({ description: 'Neighborhood of the address.' }),
            ),
            number: Schema.optionalKey(
              Schema.String.annotate({ description: 'Number of the address.' }),
            ),
            receiverName: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the receiver.' }),
            ),
            reference: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Reference that may help in the location of the address.',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: 'State of the address.' }),
            ),
            street: Schema.optionalKey(
              Schema.String.annotate({ description: 'Street of the address.' }),
            ),
          }),
        ).annotate({ description: 'Information on each available address.' }),
      ),
      canEditData: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Data can be edited.' }),
      ),
      clientPreferencesData: Schema.optionalKey(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: "Client's locale. Examples: `pt-BR` and `en-US`.",
            }),
          ),
          optinNewsLetter: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '`true` if the client opted to receive newsletter from the store.',
            }),
          ),
        }).annotate({
          description: 'Object containing preferences from the client who placed the order.',
        }),
      ),
      clientProfileData: Schema.optionalKey(
        Schema.Struct({
          corporateDocument: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Corporate document, if the customer is a legal entity.',
            }),
          ),
          corporateName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Company name, if the customer is a legal entity.',
            }),
          ),
          corporatePhone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Corporate phone number, if the customer is a legal entity.',
            }),
          ),
          customerClass: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
          ),
          document: Schema.optionalKey(
            Schema.String.annotate({ description: 'Document informed by the customer.' }),
          ),
          documentType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the document informed by the customer.',
            }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address.' })),
          firstName: Schema.optionalKey(Schema.String.annotate({ description: 'First name.' })),
          isCorporate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the customer is a legal entity.',
            }),
          ),
          lastName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name.' })),
          phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number.' })),
          profileCompleteOnLoading: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether profile is complete on loading.',
            }),
          ),
          profileErrorOnLoading: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates whether profile presents error on loading.',
            }),
          ),
          stateInscription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'State inscription, if the customer is a legal entity.',
            }),
          ),
          tradeName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Trade name, if the customer is a legal entity.',
            }),
          ),
        }).annotate({ description: "Customer's profile information." }),
      ),
      commercialConditionData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Object containing commercial condition information.',
        }),
      ),
      customData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Customer additional information.',
        }),
      ),
      giftRegistryData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Gift registry list information.',
        }),
      ),
      hooksData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ description: 'Hooks information.' }),
      ),
      ignoreProfileData: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Ignore customer profile data.' }),
      ),
      invoiceData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: "Object containing information pertinent to the order's invoice.",
        }),
      ),
      isCheckedIn: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates whether order is checked in.' }),
      ),
      itemMetadata: Schema.optionalKey(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                detailUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Detail URL.' }),
                ),
                ean: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'European Article Number.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
                productId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product ID.' }),
                ),
                refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
                seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
                skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
              }),
            ).annotate({
              description: 'List of objects containing metadata on each item in the order.',
            }),
          ),
        }).annotate({ description: 'Item metadata.' }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            additionalInfo: Schema.optionalKey(
              Schema.Struct({
                brandId: Schema.optionalKey(Schema.String.annotate({ description: 'Brand ID.' })),
                brandName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Brand name.' }),
                ),
                dimension: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Dimension.' }),
                ),
                offeringInfo: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering information.' }),
                ),
                offeringType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type.' }),
                ),
                offeringTypeId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type ID.' }),
                ),
              }).annotate({ description: 'Additional information.' }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array containing information on attachments.',
              }),
            ),
            availability: Schema.optionalKey(
              Schema.String.annotate({ description: 'Availability' }),
            ),
            bundleItems: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Service identifier.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Service name.' }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Service price in cents.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Service type.' }),
                  ),
                }),
              ).annotate({
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              }),
            ),
            detailUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Detail URL.' })),
            ean: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'European Article Number.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the item.' })),
            imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
            isGift: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether item is a gift.' }),
            ),
            listPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'List price in cents.' }),
            ),
            manualPrice: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Manual price in cents.',
              }),
            ),
            manualPriceAppliedBy: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'User that applied the manual price, if that is the case.',
              }),
            ),
            manufacturerCode: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Manufacturer code.' }),
            ),
            measurementUnit: Schema.optionalKey(
              Schema.String.annotate({ description: 'Measurement unit' }),
            ),
            modalType: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Modal type.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
            parentAssemblyBinding: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Parent assembly binding.' }),
            ),
            parentItemIndex: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Parent item index.',
              }),
            ),
            preSaleDate: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Presale date.' }),
            ),
            price: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Price in cents.' }),
            ),
            priceDefinition: Schema.optionalKey(
              Schema.Struct({
                calculatedSellingPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "Item's calculated unitary selling price in cents.",
                  }),
                ),
                sellingPrices: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Rounding quantity, meaning how many items are rounded to this value.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Value in cents for that specific rounding.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                  }),
                ),
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total value for all units of the item in cents.',
                  }),
                ),
              }).annotate({ description: 'Price information for all units of a specific item.' }),
            ),
            priceTags: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  identifier: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag identifier.' }),
                  ),
                  isPercentual: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether price tag value is applied through a percentage.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag name.' }),
                  ),
                  rawValue: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag raw value.',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag value.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              }),
            ),
            priceValidUntil: Schema.optionalKey(
              Schema.String.annotate({ description: 'Price expiration date and time.' }),
            ),
            productCategories: Schema.optionalKey(
              Schema.Struct({
                '{ID}': Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Product category corresponding to the ID in the field key.',
                  }),
                ),
              }).annotate({
                description: 'Object, where each field is an ID from `productCategoryIds`.',
              }),
            ),
            productCategoryIds: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product category IDs.' }),
            ),
            productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
            productRefId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product Ref ID.' }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
            ),
            refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
            rewardValue: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reward value in cents.',
              }),
            ),
            seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
            sellerChain: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate({
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              }),
            ),
            sellingPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              }),
            ),
            skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
            tax: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax value in cents.' }),
            ),
            uniqueId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique ID.' })),
            unitMultiplier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Unit multiplier' }),
            ),
          }),
        ).annotate({ description: 'Information on each item in the order.' }),
      ),
      itemsOrdination: Schema.optionalKey(
        Schema.Struct({
          ascending: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the ordering is ascending.',
            }),
          ),
          criteria: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Criteria adopted to order the items in the list.',
            }),
          ),
        }).annotate({
          description:
            'Object containing information about the ordering of items within the orderForm.',
        }),
      ),
      loggedIn: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates whether the user is logged into the store.',
        }),
      ),
      marketingData: Schema.Struct({
        coupon: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('free-shipping')),
        ).annotate({
          description:
            'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
        }),
        utmCampaign: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('Black friday')))
          .annotate({ description: 'UTM campaign.' }),
        utmMedium: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('CPC')))
          .annotate({ description: 'UTM medium.' }),
        utmSource: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('Facebook')))
          .annotate({ description: 'UTM source.' }),
        utmiCampaign: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_campaign-exmaple')))
          .annotate({ description: 'utmi_campaign (internal utm).' }),
        utmiPage: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_page-example')))
          .annotate({ description: 'utmi_page (internal utm).' }),
        utmiPart: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_part-exmaple')))
          .annotate({ description: 'utmi_part (internal utm).' }),
      }).annotate({
        description:
          'Object containIng promotion data such as coupon tracking information and internal or external UTMs.',
      }),
      messages: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'Array containing an object for each message generated by our servers while processing the request.',
        }),
      ),
      openTextField: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed('open-text-example')))
        .annotate({
          description:
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
        }),
      orderFormId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID of the orderForm corresponding to a specific cart.',
        }),
      ),
      paymentData: Schema.optionalKey(
        Schema.Struct({
          giftCards: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                balance: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Gift card balance in cents.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Gift card ID.' })),
                inUse: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether gift card is in use.',
                  }),
                ),
                isSpecialCard: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether gift card is special.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Gift card name.' }),
                ),
                redemptionCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Gift card redemption code.' }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Gift card value in cents.',
                  }),
                ),
              }),
            ).annotate({ description: 'Gift card information, if it applies to the order.' }),
          ),
          transactions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                isActive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether transaction is active.',
                  }),
                ),
                merchantName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Merchant name.' }),
                ),
                payments: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      accountId: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Account ID.' }),
                      ),
                      bin: Schema.optionalKey(Schema.String.annotate({ description: 'Bin.' })),
                      installments: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of installments.',
                        }),
                      ),
                      paymentSystem: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Payment system.' }),
                      ),
                      referenceValue: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Value including interest, in case it applies. Displayed in cents.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Information on each payment.' }),
                ),
                sharedTransaction: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whather transaction is shared.',
                  }),
                ),
                transactionId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Transaction ID.' }),
                ),
              }),
            ).annotate({ description: 'Information on each transaction pertinent to the order.' }),
          ),
        }).annotate({ description: "Information on the order's payment." }),
      ),
      profileProvider: Schema.optionalKey(
        Schema.String.annotate({ description: 'Profile provider.' }),
      ),
      ratesAndBenefitsData: Schema.optionalKey(
        Schema.Struct({
          rateAndBenefitsIdentifiers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List with rates and benefits identifiers.',
            }),
          ),
          teaser: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List with rates and benefits teasers.',
            }),
          ),
        }).annotate({ description: 'Information on rates and benefits that apply to the order.' }),
      ),
      salesChannel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Attribute created by the seller, in their VTEX store configuration.',
        }),
      ),
      selectableGifts: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Array containing the data of the item selected as a gift.',
        }),
      ),
      sellers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Seller ID.' })),
            logo: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Seller logo.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Seller name.' })),
          }),
        ).annotate({ description: 'Information on each seller.' }),
      ),
      shippingData: Schema.optionalKey(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Struct({
              addressId: Schema.optionalKey(Schema.String.annotate({ description: 'Address ID.' })),
              addressType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of address. For example, `Residential` or `Pickup`.',
                }),
              ),
              city: Schema.optionalKey(
                Schema.String.annotate({ description: 'City of the shipping address.' }),
              ),
              complement: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Complement to the shipping address, in case it applies.',
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Three letter ISO code of the country of the shipping address.',
                }),
              ),
              geoCoordinates: Schema.optionalKey(
                Schema.Array(Schema.Number).annotate({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                }),
              ),
              isDisposable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether address is disposable.',
                }),
              ),
              neighborhood: Schema.optionalKey(
                Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
              ),
              number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                }),
              ),
              postalCode: Schema.optionalKey(
                Schema.String.annotate({ description: 'Postal code.' }),
              ),
              receiverName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the person who is going to receive the order.',
                }),
              ),
              reference: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                }),
              ),
              state: Schema.optionalKey(
                Schema.String.annotate({ description: 'State of the shipping address.' }),
              ),
              street: Schema.optionalKey(
                Schema.String.annotate({ description: 'Street of the shipping address.' }),
              ),
            }).annotate({ description: 'Address information.' }),
          ),
          availableAddresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                addressType: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: 'City of the shipping address.' }),
                ),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(Schema.Number).annotate({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether address is disposable.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Postal code.' }),
                ),
                receiverName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({ description: 'State of the shipping address.' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Street of the shipping address.' }),
                ),
              }),
            ).annotate({
              description: 'Array with information on the available addresses for the order.',
            }),
          ),
          logisticsInfo: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                deliveryChannels: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Delivery channel ID.' }),
                      ),
                    }),
                  ).annotate({ description: 'List of available delivery channels.' }),
                ),
                itemId: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                itemIndex: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Index corresponding to the position of the object in the `items` array.',
                  }),
                ),
                selectedDeliveryChannel: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Delivery channel selected by the customer.',
                  }),
                ),
                selectedSla: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SLA selected by the customer.' }),
                ),
                shipsTo: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ description: 'Three letter country code.' }),
                  ).annotate({ description: 'List of countries that the item may be shipped to.' }),
                ),
                slas: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      deliveryChannel: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Delivery channel.' }),
                      ),
                      deliveryIds: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            courierId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Courier ID.' }),
                            ),
                            courierName: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Courier name.' }),
                            ),
                            dockId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Warehouse ID.' }),
                            ),
                            quantity: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Quantity.',
                              }),
                            ),
                            warehouseId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Warehouse ID.' }),
                            ),
                          }),
                        ).annotate({ description: 'Information on each delivery ID.' }),
                      ),
                      id: Schema.optionalKey(Schema.String.annotate({ description: 'SLA ID.' })),
                      listPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'List price in cents.',
                        }),
                      ),
                      lockTTL: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Estimate date of delivery.' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'SLA name.' }),
                      ),
                      pickupDistance: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Pickup point distance.',
                        }),
                      ),
                      pickupPointId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Pickup point ID.' }),
                      ),
                      pickupStoreInfo: Schema.optionalKey(
                        Schema.Struct({
                          additionalInfo: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Additional information.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                addressType: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'City of the shipping address.',
                                  }),
                                ),
                                complement: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Schema.optionalKey(
                                  Schema.Array(Schema.Number).annotate({
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                neighborhood: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Postal code.' }),
                                ),
                                reference: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  }),
                                ),
                                state: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'State of the shipping address.',
                                  }),
                                ),
                                street: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Street of the shipping address.',
                                  }),
                                ),
                              }),
                            ).annotate({ description: 'Address information.' }),
                          ),
                          dockId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Corresponding dock ID.',
                            }),
                          ),
                          friendlyName: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Friendly name.',
                            }),
                          ),
                          isPickupStore: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Indicates whether it is the pickup store.',
                            }),
                          ),
                        }).annotate({ description: 'Information on the pickup store.' }),
                      ),
                      polygonName: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Polygon name.' }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price in cents.',
                        }),
                      ),
                      shippingEstimate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                        }),
                      ),
                      shippingEstimateDate: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Shipping estimate date.',
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Tax in cents.',
                        }),
                      ),
                      transitTime: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Transit time. For instance, "three business days" is represented `3bd`.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Information on available SLAs.' }),
                ),
              }),
            ).annotate({
              description:
                'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
            }),
          ),
          selectedAddresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                addressType: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: 'City of the shipping address.' }),
                ),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(Schema.Number).annotate({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether address is disposable.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Postal code.' }),
                ),
                receiverName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({ description: 'State of the shipping address.' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Street of the shipping address.' }),
                ),
              }),
            ).annotate({
              description: 'Array with information on the selected addresses for the order.',
            }),
          ),
        }).annotate({ description: 'Shipping information pertinent to the order.' }),
      ),
      storeId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'ID of the store.' }),
      ),
      storePreferencesData: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
        }),
      ),
      subscriptionData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ description: 'Subscription information.' }),
      ),
      totalizers: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
        }),
      ),
      userProfileId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique ID associated with the customer profile.' }),
      ),
      userType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'User type.' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
        }),
      ),
    }),
  ),
})

export const putApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ orderFormId: Schema.String, appId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      description: 'Here you must add the pairs of Field Name and Field Value.',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const putApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        orderFormId: Schema.String,
        appId: Schema.String,
        appFieldName: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(SetsinglecustomfieldvalueRequestSchema),
  })

export const deleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        orderFormId: Schema.String,
        appId: Schema.String,
        appFieldName: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  })

export const getApiCheckoutPubOrderFormOrderFormIdInstallmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orderFormId: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiCheckoutPubOrderFormOrderFormIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowManualPrice: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Permission to modify item price manually.' }),
      ),
      availableAccounts: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Available accounts.' }),
      ),
      availableAddresses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            addressId: Schema.optionalKey(Schema.String.annotate({ description: 'Address ID.' })),
            addressType: Schema.optionalKey(
              Schema.String.annotate({ description: 'Address type.' }),
            ),
            city: Schema.optionalKey(
              Schema.String.annotate({ description: 'City of the address.' }),
            ),
            complement: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Complement to the address.' }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Country of the address. ISO three-letter code.',
              }),
            ),
            geoCoordinates: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'Array containing two floats with geocoordinates, first longitude, then latitude.',
              }),
            ),
            isDisposable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether address is disposable.' }),
            ),
            neighborhood: Schema.optionalKey(
              Schema.String.annotate({ description: 'Neighborhood of the address.' }),
            ),
            number: Schema.optionalKey(
              Schema.String.annotate({ description: 'Number of the address.' }),
            ),
            receiverName: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the receiver.' }),
            ),
            reference: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Reference that may help in the location of the address.',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: 'State of the address.' }),
            ),
            street: Schema.optionalKey(
              Schema.String.annotate({ description: 'Street of the address.' }),
            ),
          }),
        ).annotate({ description: 'Information on each available address.' }),
      ),
      canEditData: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Data can be edited.' }),
      ),
      clientPreferencesData: Schema.Struct({
        locale: Schema.optionalKey(
          Schema.String.annotate({
            description: "Client's locale. Examples: `pt-BR` and `en-US`.",
          }),
        ),
        optinNewsLetter: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description: '`true` if the client opted to receive newsletter from the store.',
        }),
      }).annotate({
        description: 'Object containing preferences from the client who placed the order.',
      }),
      clientProfileData: Schema.optionalKey(
        Schema.Struct({
          corporateDocument: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Corporate document, if the customer is a legal entity.',
            }),
          ),
          corporateName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Company name, if the customer is a legal entity.',
            }),
          ),
          corporatePhone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Corporate phone number, if the customer is a legal entity.',
            }),
          ),
          customerClass: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
          ),
          document: Schema.optionalKey(
            Schema.String.annotate({ description: 'Document informed by the customer.' }),
          ),
          documentType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the document informed by the customer.',
            }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address.' })),
          firstName: Schema.optionalKey(Schema.String.annotate({ description: 'First name.' })),
          isCorporate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the customer is a legal entity.',
            }),
          ),
          lastName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name.' })),
          phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number.' })),
          profileCompleteOnLoading: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether profile is complete on loading.',
            }),
          ),
          profileErrorOnLoading: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates whether profile presents error on loading.',
            }),
          ),
          stateInscription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'State inscription, if the customer is a legal entity.',
            }),
          ),
          tradeName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Trade name, if the customer is a legal entity.',
            }),
          ),
        }).annotate({ description: "Customer's profile information." }),
      ),
      commercialConditionData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Object containing commercial condition information.',
        }),
      ),
      customData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Customer additional information.',
        }),
      ),
      giftRegistryData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Gift registry list information.',
        }),
      ),
      hooksData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ description: 'Hooks information.' }),
      ),
      ignoreProfileData: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Ignore customer profile data.' }),
      ),
      invoiceData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: "Object containing information pertinent to the order's invoice.",
        }),
      ),
      isCheckedIn: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates whether order is checked in.' }),
      ),
      itemMetadata: Schema.optionalKey(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                detailUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Detail URL.' }),
                ),
                ean: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'European Article Number.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
                productId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product ID.' }),
                ),
                refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
                seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
                skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
              }),
            ).annotate({
              description: 'List of objects containing metadata on each item in the order.',
            }),
          ),
        }).annotate({ description: 'Item metadata.' }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            additionalInfo: Schema.optionalKey(
              Schema.Struct({
                brandId: Schema.optionalKey(Schema.String.annotate({ description: 'Brand ID.' })),
                brandName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Brand name.' }),
                ),
                dimension: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Dimension.' }),
                ),
                offeringInfo: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering information.' }),
                ),
                offeringType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type.' }),
                ),
                offeringTypeId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type ID.' }),
                ),
              }).annotate({ description: 'Additional information.' }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array containing information on attachments.',
              }),
            ),
            availability: Schema.optionalKey(
              Schema.String.annotate({ description: 'Availability.' }),
            ),
            bundleItems: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Service identifier.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Service name.' }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Service price in cents.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Service type.' }),
                  ),
                }),
              ).annotate({
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              }),
            ),
            detailUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Detail URL.' })),
            ean: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'European Article Number.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the item.' })),
            imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
            isGift: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether item is a gift.' }),
            ),
            listPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'List price in cents.' }),
            ),
            manualPrice: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Manual price in cents.',
              }),
            ),
            manualPriceAppliedBy: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'User that applied the manual price, if that is the case.',
              }),
            ),
            manufacturerCode: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Manufacturer code.' }),
            ),
            measurementUnit: Schema.optionalKey(
              Schema.String.annotate({ description: 'Measurement unit.' }),
            ),
            modalType: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Modal type.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
            parentAssemblyBinding: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Parent assembly binding.' }),
            ),
            parentItemIndex: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Parent item index.',
              }),
            ),
            preSaleDate: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Presale date.' }),
            ),
            price: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Price in cents.' }),
            ),
            priceDefinition: Schema.optionalKey(
              Schema.Struct({
                calculatedSellingPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "Item's calculated unitary selling price in cents.",
                  }),
                ),
                sellingPrices: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Rounding quantity, meaning how many items are rounded to this value.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Value in cents for that specific rounding.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                  }),
                ),
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total value for all units of the item in cents.',
                  }),
                ),
              }).annotate({ description: 'Price information for all units of a specific item.' }),
            ),
            priceTags: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  identifier: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag identifier.' }),
                  ),
                  isPercentual: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether price tag value is applied through a percentage.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag name.' }),
                  ),
                  rawValue: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag raw value.',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag value.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              }),
            ),
            priceValidUntil: Schema.optionalKey(
              Schema.String.annotate({ description: 'Price expiration date and time.' }),
            ),
            productCategories: Schema.optionalKey(
              Schema.Struct({
                '{ID}': Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Product category corresponding to the ID in the field key.',
                  }),
                ),
              }).annotate({
                description: 'Object, where each field is an ID from `productCategoryIds`.',
              }),
            ),
            productCategoryIds: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product category IDs.' }),
            ),
            productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
            productRefId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product Ref ID.' }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
            ),
            refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
            rewardValue: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reward value in cents.',
              }),
            ),
            seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
            sellerChain: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate({
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              }),
            ),
            sellingPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              }),
            ),
            skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
            tax: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax value in cents.' }),
            ),
            uniqueId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique ID.' })),
            unitMultiplier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Unit multiplier.' }),
            ),
          }),
        ).annotate({ description: 'Information on each item in the order.' }),
      ),
      itemsOrdination: Schema.optionalKey(
        Schema.Struct({
          ascending: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the ordering is ascending.',
            }),
          ),
          criteria: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Criteria adopted to order the items in the list.',
            }),
          ),
        }).annotate({
          description:
            'Object containing information about the ordering of items within the orderForm.',
        }),
      ),
      loggedIn: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates whether the user is logged into the store.',
        }),
      ),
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
        utmMedium: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPC'))).annotate({
          description: 'UTM medium.',
        }),
        utmSource: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('Facebook')),
        ).annotate({ description: 'UTM source.' }),
        utmiCampaign: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_campaign-example')))
          .annotate({ description: 'utmi_campaign (internal utm).' }),
        utmiPage: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_page-example')))
          .annotate({ description: 'utmi_page (internal utm).' }),
        utmiPart: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_part-example')))
          .annotate({ description: 'utmi_part (internal utm).' }),
      }).annotate({
        description:
          'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      }),
      messages: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'Array containing an object for each message generated by our servers while processing the request.',
        }),
      ),
      openTextField: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed('open-text-example')))
        .annotate({
          description:
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
        }),
      orderFormId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID of the orderForm corresponding to a specific cart.',
        }),
      ),
      paymentData: Schema.optionalKey(
        Schema.Struct({
          giftCards: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                balance: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Gift card balance in cents.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Gift card ID.' })),
                inUse: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether gift card is in use.',
                  }),
                ),
                isSpecialCard: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether gift card is special.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Gift card name.' }),
                ),
                redemptionCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Gift card redemption code.' }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Gift card value in cents.',
                  }),
                ),
              }),
            ).annotate({ description: 'Gift card information, if it applies to the order.' }),
          ),
          transactions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                isActive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether transaction is active.',
                  }),
                ),
                merchantName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Merchant name.' }),
                ),
                payments: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      accountId: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Account ID.' }),
                      ),
                      bin: Schema.optionalKey(Schema.String.annotate({ description: 'Bin.' })),
                      installments: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of installments.',
                        }),
                      ),
                      paymentSystem: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Payment system.' }),
                      ),
                      referenceValue: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Value including interest, in case it applies. Displayed in cents.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Information on each payment.' }),
                ),
                sharedTransaction: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whather transaction is shared.',
                  }),
                ),
                transactionId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Transaction ID.' }),
                ),
              }),
            ).annotate({ description: 'Information on each transaction pertinent to the order.' }),
          ),
        }).annotate({ description: "Information on the order's payment." }),
      ),
      profileProvider: Schema.optionalKey(
        Schema.String.annotate({ description: 'Profile provider.' }),
      ),
      ratesAndBenefitsData: Schema.optionalKey(
        Schema.Struct({
          rateAndBenefitsIdentifiers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List with rates and benefits identifiers.',
            }),
          ),
          teaser: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List with rates and benefits teasers.',
            }),
          ),
        }).annotate({ description: 'Information on rates and benefits that apply to the order.' }),
      ),
      salesChannel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Attribute created by the seller, in their VTEX store configuration.',
        }),
      ),
      selectableGifts: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Array containing the data of the item selected as a gift.',
        }),
      ),
      sellers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Seller ID.' })),
            logo: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Seller logo.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Seller name.' })),
          }),
        ).annotate({ description: 'Information on each seller.' }),
      ),
      shippingData: Schema.optionalKey(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Struct({
              addressId: Schema.optionalKey(Schema.String.annotate({ description: 'Address ID.' })),
              addressType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of address. For example, `Residential` or `Pickup`.',
                }),
              ),
              city: Schema.optionalKey(
                Schema.String.annotate({ description: 'City of the shipping address.' }),
              ),
              complement: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Complement to the shipping address, in case it applies.',
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Three letter ISO code of the country of the shipping address.',
                }),
              ),
              geoCoordinates: Schema.optionalKey(
                Schema.Array(Schema.Number).annotate({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                }),
              ),
              isDisposable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether address is disposable.',
                }),
              ),
              neighborhood: Schema.optionalKey(
                Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
              ),
              number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                }),
              ),
              postalCode: Schema.optionalKey(
                Schema.String.annotate({ description: 'Postal code.' }),
              ),
              receiverName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the person who is going to receive the order.',
                }),
              ),
              reference: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                }),
              ),
              state: Schema.optionalKey(
                Schema.String.annotate({ description: 'State of the shipping address.' }),
              ),
              street: Schema.optionalKey(
                Schema.String.annotate({ description: 'Street of the shipping address.' }),
              ),
            }).annotate({ description: 'Address information.' }),
          ),
          availableAddresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                addressType: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: 'City of the shipping address.' }),
                ),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(Schema.Number).annotate({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether address is disposable.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Postal code.' }),
                ),
                receiverName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({ description: 'State of the shipping address.' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Street of the shipping address.' }),
                ),
              }),
            ).annotate({
              description: 'Array with information on the available addresses for the order.',
            }),
          ),
          logisticsInfo: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                deliveryChannels: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Delivery channel ID.' }),
                      ),
                    }),
                  ).annotate({ description: 'List of available delivery channels.' }),
                ),
                itemId: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                itemIndex: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Index corresponding to the position of the object in the `items` array.',
                  }),
                ),
                selectedDeliveryChannel: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Delivery channel selected by the customer.',
                  }),
                ),
                selectedSla: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SLA selected by the customer.' }),
                ),
                shipsTo: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ description: 'Three letter country code.' }),
                  ).annotate({ description: 'List of countries that the item may be shipped to.' }),
                ),
                slas: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      deliveryChannel: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Delivery channel.' }),
                      ),
                      deliveryIds: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            courierId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Courier ID.' }),
                            ),
                            courierName: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Courier name.' }),
                            ),
                            dockId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Warehouse ID.' }),
                            ),
                            quantity: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Quantity.',
                              }),
                            ),
                            warehouseId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Warehouse ID.' }),
                            ),
                          }),
                        ).annotate({ description: 'Information on each delivery ID.' }),
                      ),
                      id: Schema.optionalKey(Schema.String.annotate({ description: 'SLA ID.' })),
                      listPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'List price in cents.',
                        }),
                      ),
                      lockTTL: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Estimate date of delivery.' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'SLA name.' }),
                      ),
                      pickupDistance: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Pickup point distance.',
                        }),
                      ),
                      pickupPointId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Pickup point ID.' }),
                      ),
                      pickupStoreInfo: Schema.optionalKey(
                        Schema.Struct({
                          additionalInfo: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Additional information.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                addressType: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'City of the shipping address.',
                                  }),
                                ),
                                complement: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Schema.optionalKey(
                                  Schema.Array(Schema.Number).annotate({
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                neighborhood: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Postal code.' }),
                                ),
                                reference: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  }),
                                ),
                                state: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'State of the shipping address.',
                                  }),
                                ),
                                street: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Street of the shipping address.',
                                  }),
                                ),
                              }),
                            ).annotate({ description: 'Address information.' }),
                          ),
                          dockId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Corresponding dock ID.',
                            }),
                          ),
                          friendlyName: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Friendly name.',
                            }),
                          ),
                          isPickupStore: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Indicates whether it is the pickup store.',
                            }),
                          ),
                        }).annotate({ description: 'Information on the pickup store.' }),
                      ),
                      polygonName: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Polygon name.' }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price in cents.',
                        }),
                      ),
                      shippingEstimate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                        }),
                      ),
                      shippingEstimateDate: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Shipping estimate date.',
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Tax in cents.',
                        }),
                      ),
                      transitTime: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Transit time. For instance, "three business days" is represented `3bd`.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Information on available SLAs.' }),
                ),
              }),
            ).annotate({
              description:
                'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
            }),
          ),
          selectedAddresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                addressType: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: 'City of the shipping address.' }),
                ),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(Schema.Number).annotate({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether address is disposable.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Postal code.' }),
                ),
                receiverName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({ description: 'State of the shipping address.' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Street of the shipping address.' }),
                ),
              }),
            ).annotate({
              description: 'Array with information on the selected addresses for the order.',
            }),
          ),
        }).annotate({ description: 'Shipping information pertinent to the order.' }),
      ),
      storeId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'ID of the store.' }),
      ),
      storePreferencesData: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
        }),
      ),
      subscriptionData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ description: 'Subscription information.' }),
      ),
      totalizers: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
        }),
      ),
      userProfileId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique ID associated with the customer profile.' }),
      ),
      userType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'User type.' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
        }),
      ),
    }),
  ),
})

export const postApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({})
      .pipe(Schema.withDecodingDefault(Effect.succeed({})))
      .annotate({ description: 'This object must be empty.' }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiCheckoutPubOrderFormOrderFormIdItemsUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowManualPrice: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Permission to modify item price manually.' }),
      ),
      availableAccounts: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Available accounts.' }),
      ),
      availableAddresses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            addressId: Schema.optionalKey(Schema.String.annotate({ description: 'Address ID.' })),
            addressType: Schema.optionalKey(
              Schema.String.annotate({ description: 'Address type.' }),
            ),
            city: Schema.optionalKey(
              Schema.String.annotate({ description: 'City of the address.' }),
            ),
            complement: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Complement to the address.' }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Country of the address. ISO three-letter code.',
              }),
            ),
            geoCoordinates: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List with the two geocoordinates.',
              }),
            ),
            isDisposable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether address is disposable.' }),
            ),
            neighborhood: Schema.optionalKey(
              Schema.String.annotate({ description: 'Neighborhood of the address.' }),
            ),
            number: Schema.optionalKey(
              Schema.String.annotate({ description: 'Number of the address.' }),
            ),
            receiverName: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the receiver.' }),
            ),
            reference: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Reference that may help in the location of the address.',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: 'State of the address.' }),
            ),
            street: Schema.optionalKey(
              Schema.String.annotate({ description: 'Street of the address.' }),
            ),
          }),
        ).annotate({ description: 'Information on each available address.' }),
      ),
      canEditData: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Data can be edited.' }),
      ),
      clientPreferencesData: Schema.Struct({
        locale: Schema.optionalKey(
          Schema.String.annotate({
            description: "Client's locale. Examples: `pt-BR` and `en-US`.",
          }),
        ),
        optinNewsLetter: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description: '`true` if the client opted to receive newsletter from the store.',
        }),
      }).annotate({
        description: 'Object containing preferences from the client who placed the order.',
      }),
      clientProfileData: Schema.optionalKey(
        Schema.Struct({
          corporateDocument: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Corporate document, if the customer is a legal entity.',
            }),
          ),
          corporateName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Company name, if the customer is a legal entity.',
            }),
          ),
          corporatePhone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Corporate phone number, if the customer is a legal entity.',
            }),
          ),
          customerClass: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
          ),
          document: Schema.optionalKey(
            Schema.String.annotate({ description: 'Document informed by the customer.' }),
          ),
          documentType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the document informed by the customer.',
            }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address.' })),
          firstName: Schema.optionalKey(Schema.String.annotate({ description: 'First name.' })),
          isCorporate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the customer is a legal entity.',
            }),
          ),
          lastName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name.' })),
          phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number.' })),
          profileCompleteOnLoading: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether profile is complete on loading.',
            }),
          ),
          profileErrorOnLoading: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates whether profile presents error on loading.',
            }),
          ),
          stateInscription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'State inscription, if the customer is a legal entity.',
            }),
          ),
          tradeName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Trade name, if the customer is a legal entity.',
            }),
          ),
        }).annotate({ description: "Customer's profile information." }),
      ),
      commercialConditionData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Object containing commercial condition information.',
        }),
      ),
      customData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Customer additional information.',
        }),
      ),
      giftRegistryData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Gift registry list information.',
        }),
      ),
      hooksData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ description: 'Hooks information.' }),
      ),
      ignoreProfileData: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Ignore customer profile data.' }),
      ),
      invoiceData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: "Object containing information pertinent to the order's invoice.",
        }),
      ),
      isCheckedIn: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates whether order is checked in.' }),
      ),
      itemMetadata: Schema.optionalKey(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                detailUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Detail URL.' }),
                ),
                ean: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'European Article Number.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
                productId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product ID.' }),
                ),
                refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
                seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
                skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
              }),
            ).annotate({
              description: 'List of objects containing metadata on each item in the order.',
            }),
          ),
        }).annotate({ description: 'Item metadata.' }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            additionalInfo: Schema.optionalKey(
              Schema.Struct({
                brandId: Schema.optionalKey(Schema.String.annotate({ description: 'Brand ID.' })),
                brandName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Brand name.' }),
                ),
                dimension: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Dimension.' }),
                ),
                offeringInfo: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering information.' }),
                ),
                offeringType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type.' }),
                ),
                offeringTypeId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type ID.' }),
                ),
              }).annotate({ description: 'Additional information.' }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array containing information on attachments.',
              }),
            ),
            availability: Schema.optionalKey(
              Schema.String.annotate({ description: 'Availability.' }),
            ),
            bundleItems: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Service identifier.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Service name.' }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Service price in cents.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Service type.' }),
                  ),
                }),
              ).annotate({
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              }),
            ),
            detailUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Detail URL.' })),
            ean: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'European Article Number.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the item.' })),
            imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
            isGift: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether item is a gift.' }),
            ),
            listPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'List price in cents.' }),
            ),
            manualPrice: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Manual price in cents.',
              }),
            ),
            manualPriceAppliedBy: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'User that applied the manual price, if that is the case.',
              }),
            ),
            manufacturerCode: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Manufacturer code.' }),
            ),
            measurementUnit: Schema.optionalKey(
              Schema.String.annotate({ description: 'Measurement unit.' }),
            ),
            modalType: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Modal type.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
            parentAssemblyBinding: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Parent assembly binding.' }),
            ),
            parentItemIndex: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Parent item index.',
              }),
            ),
            preSaleDate: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Presale date.' }),
            ),
            price: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Price in cents.' }),
            ),
            priceDefinition: Schema.optionalKey(
              Schema.Struct({
                calculatedSellingPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "Item's calculated unitary selling price in cents.",
                  }),
                ),
                sellingPrices: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Rounding quantity, meaning how many items are rounded to this value.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Value in cents for that specific rounding.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                  }),
                ),
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total value for all units of the item in cents.',
                  }),
                ),
              }).annotate({ description: 'Price information for all units of a specific item.' }),
            ),
            priceTags: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  identifier: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag identifier.' }),
                  ),
                  isPercentual: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether price tag value is applied through a percentage.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag name.' }),
                  ),
                  rawValue: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag raw value.',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag value.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              }),
            ),
            priceValidUntil: Schema.optionalKey(
              Schema.String.annotate({ description: 'Price expiration date and time.' }),
            ),
            productCategories: Schema.optionalKey(
              Schema.Struct({
                '{ID}': Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Product category corresponding to the ID in the field key.',
                  }),
                ),
              }).annotate({
                description: 'Object, where each field is an ID from `productCategoryIds`.',
              }),
            ),
            productCategoryIds: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product category IDs.' }),
            ),
            productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
            productRefId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product Ref ID.' }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
            ),
            refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
            rewardValue: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reward value in cents.',
              }),
            ),
            seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
            sellerChain: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate({
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              }),
            ),
            sellingPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              }),
            ),
            skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
            tax: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax value in cents.' }),
            ),
            uniqueId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique ID.' })),
            unitMultiplier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Unit multiplier.' }),
            ),
          }),
        ).annotate({ description: 'Information on each item in the order.' }),
      ),
      itemsOrdination: Schema.optionalKey(
        Schema.Struct({
          ascending: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the ordering is ascending.',
            }),
          ),
          criteria: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Criteria adopted to order the items in the list.',
            }),
          ),
        }).annotate({
          description:
            'Object containing information about the ordering of items within the `orderForm`.',
        }),
      ),
      loggedIn: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates whether the user is logged into the store.',
        }),
      ),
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
        utmMedium: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPC'))).annotate({
          description: 'UTM medium.',
        }),
        utmSource: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('Facebook')),
        ).annotate({ description: 'UTM source.' }),
        utmiCampaign: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_campaign-example')))
          .annotate({ description: 'utmi_campaign (internal utm).' }),
        utmiPage: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_page-example')))
          .annotate({ description: 'utmi_page (internal utm).' }),
        utmiPart: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_part-example')))
          .annotate({ description: 'utmi_part (internal utm).' }),
      }).annotate({
        description:
          'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      }),
      messages: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'Array containing an object for each message generated by our servers while processing the request.',
        }),
      ),
      openTextField: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed('open-text-example')))
        .annotate({
          description:
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
        }),
      orderFormId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID of the orderForm corresponding to a specific cart.',
        }),
      ),
      paymentData: Schema.optionalKey(
        Schema.Struct({
          giftCards: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                balance: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Gift card balance in cents.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Gift card ID.' })),
                inUse: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether gift card is in use.',
                  }),
                ),
                isSpecialCard: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether gift card is special.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Gift card name.' }),
                ),
                redemptionCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Gift card redemption code.' }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Gift card value in cents.',
                  }),
                ),
              }),
            ).annotate({ description: 'Gift card information, if it applies to the order.' }),
          ),
          transactions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                isActive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether transaction is active.',
                  }),
                ),
                merchantName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Merchant name.' }),
                ),
                payments: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      accountId: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Account ID.' }),
                      ),
                      bin: Schema.optionalKey(Schema.String.annotate({ description: 'Bin.' })),
                      installments: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of installments.',
                        }),
                      ),
                      paymentSystem: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Payment system.' }),
                      ),
                      referenceValue: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Value including interest, in case it applies. Displayed in cents.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Information on each payment.' }),
                ),
                sharedTransaction: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whather transaction is shared.',
                  }),
                ),
                transactionId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Transaction ID.' }),
                ),
              }),
            ).annotate({ description: 'Information on each transaction pertinent to the order.' }),
          ),
        }).annotate({ description: "Information on the order's payment." }),
      ),
      profileProvider: Schema.optionalKey(
        Schema.String.annotate({ description: 'Profile provider.' }),
      ),
      ratesAndBenefitsData: Schema.optionalKey(
        Schema.Struct({
          rateAndBenefitsIdentifiers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List with rates and benefits identifiers.',
            }),
          ),
          teaser: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List with rates and benefits teasers.',
            }),
          ),
        }).annotate({ description: 'Information on rates and benefits that apply to the order.' }),
      ),
      salesChannel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Attribute created by the seller, in their VTEX store configuration.',
        }),
      ),
      selectableGifts: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Array containing the data of the item selected as a gift.',
        }),
      ),
      sellers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Seller ID.' })),
            logo: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Seller logo.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Seller name.' })),
          }),
        ).annotate({ description: 'Information on each seller.' }),
      ),
      shippingData: Schema.optionalKey(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Struct({
              addressId: Schema.optionalKey(Schema.String.annotate({ description: 'Address ID.' })),
              addressType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of address. For example, `Residential` or `Pickup`.',
                }),
              ),
              city: Schema.optionalKey(
                Schema.String.annotate({ description: 'City of the shipping address.' }),
              ),
              complement: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Complement to the shipping address, in case it applies.',
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Three letter ISO code of the country of the shipping address.',
                }),
              ),
              geoCoordinates: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Array with two strings with geocoordinates, first latitude, then longitude.',
                }),
              ),
              isDisposable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether address is disposable.',
                }),
              ),
              neighborhood: Schema.optionalKey(
                Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
              ),
              number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                }),
              ),
              postalCode: Schema.optionalKey(
                Schema.String.annotate({ description: 'Postal code.' }),
              ),
              receiverName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the person who is going to receive the order.',
                }),
              ),
              reference: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                }),
              ),
              state: Schema.optionalKey(
                Schema.String.annotate({ description: 'State of the shipping address.' }),
              ),
              street: Schema.optionalKey(
                Schema.String.annotate({ description: 'Street of the shipping address.' }),
              ),
            }).annotate({ description: 'Address information.' }),
          ),
          availableAddresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                addressType: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: 'City of the shipping address.' }),
                ),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  }),
                ),
                isDisposable: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether address is disposable.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Postal code.' }),
                ),
                receiverName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({ description: 'State of the shipping address.' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Street of the shipping address.' }),
                ),
              }),
            ).annotate({
              description: 'Array with information on the available addresses for the order.',
            }),
          ),
          logisticsInfo: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                deliveryChannels: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Delivery channel ID.' }),
                      ),
                    }),
                  ).annotate({ description: 'List of available delivery channels.' }),
                ),
                itemId: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                itemIndex: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Index corresponding to the position of the object in the `items` array.',
                  }),
                ),
                selectedDeliveryChannel: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Delivery channel selected by the customer.',
                  }),
                ),
                selectedSla: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SLA selected by the customer.' }),
                ),
                shipsTo: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ description: 'Three letter country code.' }),
                  ).annotate({ description: 'List of countries that the item may be shipped to.' }),
                ),
                slas: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      deliveryChannel: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Delivery channel.' }),
                      ),
                      deliveryIds: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            courierId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Courier ID.' }),
                            ),
                            courierName: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Courier name.' }),
                            ),
                            dockId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Warehouse ID.' }),
                            ),
                            quantity: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Quantity.',
                              }),
                            ),
                            warehouseId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Warehouse ID.' }),
                            ),
                          }),
                        ).annotate({ description: 'Information on each delivery ID.' }),
                      ),
                      id: Schema.optionalKey(Schema.String.annotate({ description: 'SLA ID.' })),
                      listPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'List price in cents.',
                        }),
                      ),
                      lockTTL: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Estimate date of delivery.' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'SLA name.' }),
                      ),
                      pickupDistance: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Pickup point distance.',
                        }),
                      ),
                      pickupPointId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Pickup point ID.' }),
                      ),
                      pickupStoreInfo: Schema.optionalKey(
                        Schema.Struct({
                          additionalInfo: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Additional information.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                addressType: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'City of the shipping address.',
                                  }),
                                ),
                                complement: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Schema.optionalKey(
                                  Schema.Array(Schema.String).annotate({
                                    description:
                                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                                  }),
                                ),
                                neighborhood: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Postal code.' }),
                                ),
                                reference: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  }),
                                ),
                                state: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'State of the shipping address.',
                                  }),
                                ),
                                street: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Street of the shipping address.',
                                  }),
                                ),
                              }),
                            ).annotate({ description: 'Address information.' }),
                          ),
                          dockId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Corresponding dock ID.',
                            }),
                          ),
                          friendlyName: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Friendly name.',
                            }),
                          ),
                          isPickupStore: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Indicates whether it is the pickup store.',
                            }),
                          ),
                        }).annotate({ description: 'Information on the pickup store.' }),
                      ),
                      polygonName: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Polygon name.' }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price in cents.',
                        }),
                      ),
                      shippingEstimate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                        }),
                      ),
                      shippingEstimateDate: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Shipping estimate date.',
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Tax in cents.',
                        }),
                      ),
                      transitTime: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Transit time. For instance, "three business days" is represented as `3bd`.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Information on available SLAs.' }),
                ),
              }),
            ).annotate({
              description:
                'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
            }),
          ),
          selectedAddresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                addressType: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: 'City of the shipping address.' }),
                ),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  }),
                ),
                isDisposable: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether address is disposable.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Postal code.' }),
                ),
                receiverName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({ description: 'State of the shipping address.' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Street of the shipping address.' }),
                ),
              }),
            ).annotate({
              description: 'Array with information on the selected addresses for the order.',
            }),
          ),
        }).annotate({ description: 'Shipping information pertinent to the order.' }),
      ),
      storeId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'ID of the store.' }),
      ),
      storePreferencesData: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
        }),
      ),
      subscriptionData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ description: 'Subscription information.' }),
      ),
      totalizers: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
        }),
      ),
      userProfileId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique ID associated with the customer profile.' }),
      ),
      userType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'User type.' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Total value of the order without separating cents. For example, $24.99 is represented as `2499`.',
        }),
      ),
    }),
  ),
})

export const putApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
      itemIndex: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PriceChangeRequestSchema),
})

export const postApiCheckoutPubOrderFormOrderFormIdMessagesClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({})
      .pipe(Schema.withDecodingDefault(Effect.succeed({})))
      .annotate({ description: 'This object must be empty.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowManualPrice: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Permission to modify item price manually.' }),
      ),
      availableAccounts: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Available accounts.' }),
      ),
      availableAddresses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            addressId: Schema.optionalKey(Schema.String.annotate({ description: 'Address ID.' })),
            addressType: Schema.optionalKey(
              Schema.String.annotate({ description: 'Address type.' }),
            ),
            city: Schema.optionalKey(
              Schema.String.annotate({ description: 'City of the address.' }),
            ),
            complement: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Complement to the address.' }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Country of the address. ISO three-letter code.',
              }),
            ),
            geoCoordinates: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'Array containing two floats with geocoordinates, first longitude, then latitude.',
              }),
            ),
            isDisposable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether address is disposable.' }),
            ),
            neighborhood: Schema.optionalKey(
              Schema.String.annotate({ description: 'Neighborhood of the address.' }),
            ),
            number: Schema.optionalKey(
              Schema.String.annotate({ description: 'Number of the address.' }),
            ),
            receiverName: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the receiver.' }),
            ),
            reference: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Reference that may help in the location of the address.',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: 'State of the address.' }),
            ),
            street: Schema.optionalKey(
              Schema.String.annotate({ description: 'Street of the address.' }),
            ),
          }),
        ).annotate({ description: 'Information on each available address.' }),
      ),
      canEditData: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Data can be edited.' }),
      ),
      clientPreferencesData: Schema.Struct({
        locale: Schema.optionalKey(
          Schema.String.annotate({
            description: "Client's locale. Examples: `pt-BR` and `en-US`.",
          }),
        ),
        optinNewsLetter: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description: '`true` if the client opted to receive newsletter from the store.',
        }),
      }).annotate({
        description: 'Object containing preferences from the client who placed the order.',
      }),
      clientProfileData: Schema.optionalKey(
        Schema.Struct({
          corporateDocument: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Corporate document, if the customer is a legal entity.',
            }),
          ),
          corporateName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Company name, if the customer is a legal entity.',
            }),
          ),
          corporatePhone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Corporate phone number, if the customer is a legal entity.',
            }),
          ),
          customerClass: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
          ),
          document: Schema.optionalKey(
            Schema.String.annotate({ description: 'Document informed by the customer.' }),
          ),
          documentType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the document informed by the customer.',
            }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address.' })),
          firstName: Schema.optionalKey(Schema.String.annotate({ description: 'First name.' })),
          isCorporate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the customer is a legal entity.',
            }),
          ),
          lastName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name.' })),
          phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number.' })),
          profileCompleteOnLoading: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether profile is complete on loading.',
            }),
          ),
          profileErrorOnLoading: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Indicates whether profile presents error on loading.',
            }),
          ),
          stateInscription: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'State inscription, if the customer is a legal entity.',
            }),
          ),
          tradeName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Trade name, if the customer is a legal entity.',
            }),
          ),
        }).annotate({ description: "Customer's profile information." }),
      ),
      commercialConditionData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Object containing commercial condition information.',
        }),
      ),
      customData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Customer additional information.',
        }),
      ),
      giftRegistryData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: 'Gift registry list information.',
        }),
      ),
      hooksData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ description: 'Hooks information.' }),
      ),
      ignoreProfileData: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Ignore customer profile data.' }),
      ),
      invoiceData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description: "Object containing information pertinent to the order's invoice.",
        }),
      ),
      isCheckedIn: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates whether order is checked in.' }),
      ),
      itemMetadata: Schema.optionalKey(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                detailUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Detail URL.' }),
                ),
                ean: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'European Article Number.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
                productId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product ID.' }),
                ),
                refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
                seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
                skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
              }),
            ).annotate({
              description: 'List of objects containing metadata on each item in the order.',
            }),
          ),
        }).annotate({ description: 'Item metadata.' }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            additionalInfo: Schema.optionalKey(
              Schema.Struct({
                brandId: Schema.optionalKey(Schema.String.annotate({ description: 'Brand ID.' })),
                brandName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Brand name.' }),
                ),
                dimension: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Dimension.' }),
                ),
                offeringInfo: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering information.' }),
                ),
                offeringType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type.' }),
                ),
                offeringTypeId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Offering type ID.' }),
                ),
              }).annotate({ description: 'Additional information.' }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array containing information on attachments.',
              }),
            ),
            availability: Schema.optionalKey(
              Schema.String.annotate({ description: 'Availability.' }),
            ),
            bundleItems: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Service identifier.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Service name.' }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Service price in cents.',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Service type.' }),
                  ),
                }),
              ).annotate({
                description:
                  'Information on services sold along with the SKU. Example: a gift package.',
              }),
            ),
            detailUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Detail URL.' })),
            ean: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'European Article Number.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the item.' })),
            imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
            isGift: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether item is a gift.' }),
            ),
            listPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'List price in cents.' }),
            ),
            manualPrice: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Manual price in cents.',
              }),
            ),
            manualPriceAppliedBy: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'User that applied the manual price, if that is the case.',
              }),
            ),
            manufacturerCode: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Manufacturer code.' }),
            ),
            measurementUnit: Schema.optionalKey(
              Schema.String.annotate({ description: 'Measurement unit.' }),
            ),
            modalType: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Modal type.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
            parentAssemblyBinding: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Parent assembly binding.' }),
            ),
            parentItemIndex: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Parent item index.',
              }),
            ),
            preSaleDate: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Presale date.' }),
            ),
            price: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Price in cents.' }),
            ),
            priceDefinition: Schema.optionalKey(
              Schema.Struct({
                calculatedSellingPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "Item's calculated unitary selling price in cents.",
                  }),
                ),
                sellingPrices: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Rounding quantity, meaning how many items are rounded to this value.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Value in cents for that specific rounding.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                  }),
                ),
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total value for all units of the item in cents.',
                  }),
                ),
              }).annotate({ description: 'Price information for all units of a specific item.' }),
            ),
            priceTags: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  identifier: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag identifier.' }),
                  ),
                  isPercentual: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether price tag value is applied through a percentage.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag name.' }),
                  ),
                  rawValue: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag raw value.',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag value.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              }),
            ),
            priceValidUntil: Schema.optionalKey(
              Schema.String.annotate({ description: 'Price expiration date and time.' }),
            ),
            productCategories: Schema.optionalKey(
              Schema.Struct({
                '{ID}': Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Product category corresponding to the ID in the field key.',
                  }),
                ),
              }).annotate({
                description: 'Object, where each field is an ID from `productCategoryIds`.',
              }),
            ),
            productCategoryIds: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product category IDs.' }),
            ),
            productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
            productRefId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Product Ref ID.' }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
            ),
            refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
            rewardValue: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reward value in cents.',
              }),
            ),
            seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
            sellerChain: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate({
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              }),
            ),
            sellingPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              }),
            ),
            skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
            tax: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax value in cents.' }),
            ),
            uniqueId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique ID.' })),
            unitMultiplier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Unit multiplier.' }),
            ),
          }),
        ).annotate({ description: 'Information on each item in the order.' }),
      ),
      itemsOrdination: Schema.optionalKey(
        Schema.Struct({
          ascending: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the ordering is ascending.',
            }),
          ),
          criteria: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Criteria adopted to order the items in the list.',
            }),
          ),
        }).annotate({
          description:
            'Object containing information about the ordering of items within the orderForm.',
        }),
      ),
      loggedIn: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates whether the user is logged into the store.',
        }),
      ),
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
        utmMedium: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPC'))).annotate({
          description: 'UTM medium.',
        }),
        utmSource: Schema.String.pipe(
          Schema.withDecodingDefault(Effect.succeed('Facebook')),
        ).annotate({ description: 'UTM source.' }),
        utmiCampaign: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_campaign-example')))
          .annotate({ description: 'utmi_campaign (internal utm).' }),
        utmiPage: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_page-example')))
          .annotate({ description: 'utmi_page (internal utm)' }),
        utmiPart: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed('utmi_part-example')))
          .annotate({ description: 'utmi_part (internal utm).' }),
      }).annotate({
        description:
          'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
      }),
      messages: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'Array containing an object for each message generated by our servers while processing the request.',
        }),
      ),
      openTextField: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed('open-text-example')))
        .annotate({
          description:
            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
        }),
      orderFormId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ID of the orderForm corresponding to a specific cart.',
        }),
      ),
      paymentData: Schema.optionalKey(
        Schema.Struct({
          giftCards: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                balance: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Gift card balance in cents.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Gift card ID.' })),
                inUse: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether gift card is in use.',
                  }),
                ),
                isSpecialCard: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether gift card is special.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Gift card name.' }),
                ),
                redemptionCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Gift card redemption code.' }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Gift card value in cents.',
                  }),
                ),
              }),
            ).annotate({ description: 'Gift card information, if it applies to the order.' }),
          ),
          transactions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                isActive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether transaction is active.',
                  }),
                ),
                merchantName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Merchant name.' }),
                ),
                payments: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      accountId: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Account ID.' }),
                      ),
                      bin: Schema.optionalKey(Schema.String.annotate({ description: 'Bin.' })),
                      installments: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of installments.',
                        }),
                      ),
                      paymentSystem: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Payment system.' }),
                      ),
                      referenceValue: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Value including interest, in case it applies. Displayed in cents.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Information on each payment.' }),
                ),
                sharedTransaction: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whather transaction is shared.',
                  }),
                ),
                transactionId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Transaction ID.' }),
                ),
              }),
            ).annotate({ description: 'Information on each transaction pertinent to the order.' }),
          ),
        }).annotate({ description: "Information on the order's payment." }),
      ),
      profileProvider: Schema.optionalKey(
        Schema.String.annotate({ description: 'Profile provider.' }),
      ),
      ratesAndBenefitsData: Schema.optionalKey(
        Schema.Struct({
          rateAndBenefitsIdentifiers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List with rates and benefits identifiers.',
            }),
          ),
          teaser: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List with rates and benefits teasers.',
            }),
          ),
        }).annotate({ description: 'Information on rates and benefits that apply to the order.' }),
      ),
      salesChannel: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Attribute created by the seller, in their VTEX store configuration.',
        }),
      ),
      selectableGifts: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Array containing the data of the item selected as a gift.',
        }),
      ),
      sellers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Seller ID.' })),
            logo: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Seller logo.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Seller name.' })),
          }),
        ).annotate({ description: 'Information on each seller.' }),
      ),
      shippingData: Schema.optionalKey(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Struct({
              addressId: Schema.optionalKey(Schema.String.annotate({ description: 'Address ID.' })),
              addressType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of address. For example, `Residential` or `Pickup`.',
                }),
              ),
              city: Schema.optionalKey(
                Schema.String.annotate({ description: 'City of the shipping address.' }),
              ),
              complement: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Complement to the shipping address, in case it applies.',
                }),
              ),
              country: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Three letter ISO code of the country of the shipping address.',
                }),
              ),
              geoCoordinates: Schema.optionalKey(
                Schema.Array(Schema.Number).annotate({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                }),
              ),
              isDisposable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether address is disposable.',
                }),
              ),
              neighborhood: Schema.optionalKey(
                Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
              ),
              number: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                }),
              ),
              postalCode: Schema.optionalKey(
                Schema.String.annotate({ description: 'Postal code.' }),
              ),
              receiverName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the person who is going to receive the order.',
                }),
              ),
              reference: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                }),
              ),
              state: Schema.optionalKey(
                Schema.String.annotate({ description: 'State of the shipping address.' }),
              ),
              street: Schema.optionalKey(
                Schema.String.annotate({ description: 'Street of the shipping address.' }),
              ),
            }).annotate({ description: 'Address information.' }),
          ),
          availableAddresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                addressType: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: 'City of the shipping address.' }),
                ),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(Schema.Number).annotate({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether address is disposable.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Postal code.' }),
                ),
                receiverName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({ description: 'State of the shipping address.' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Street of the shipping address.' }),
                ),
              }),
            ).annotate({
              description: 'Array with information on the available addresses for the order.',
            }),
          ),
          logisticsInfo: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                deliveryChannels: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Delivery channel ID.' }),
                      ),
                    }),
                  ).annotate({ description: 'List of available delivery channels.' }),
                ),
                itemId: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                itemIndex: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Index corresponding to the position of the object in the `items` array.',
                  }),
                ),
                selectedDeliveryChannel: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Delivery channel selected by the customer.',
                  }),
                ),
                selectedSla: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SLA selected by the customer.' }),
                ),
                shipsTo: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ description: 'Three letter country code.' }),
                  ).annotate({ description: 'List of countries that the item may be shipped to.' }),
                ),
                slas: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      deliveryChannel: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Delivery channel.' }),
                      ),
                      deliveryIds: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            courierId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Courier ID.' }),
                            ),
                            courierName: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Courier name.' }),
                            ),
                            dockId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Warehouse ID.' }),
                            ),
                            quantity: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Quantity.',
                              }),
                            ),
                            warehouseId: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Warehouse ID.' }),
                            ),
                          }),
                        ).annotate({ description: 'Information on each delivery ID.' }),
                      ),
                      id: Schema.optionalKey(Schema.String.annotate({ description: 'SLA ID.' })),
                      listPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'List price in cents.',
                        }),
                      ),
                      lockTTL: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Estimate date of delivery.' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'SLA name.' }),
                      ),
                      pickupDistance: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Pickup point distance.',
                        }),
                      ),
                      pickupPointId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Pickup point ID.' }),
                      ),
                      pickupStoreInfo: Schema.optionalKey(
                        Schema.Struct({
                          additionalInfo: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Additional information.',
                            }),
                          ),
                          address: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                addressType: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'City of the shipping address.',
                                  }),
                                ),
                                complement: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Schema.optionalKey(
                                  Schema.Array(Schema.Number).annotate({
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                neighborhood: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Postal code.' }),
                                ),
                                reference: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  }),
                                ),
                                state: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'State of the shipping address.',
                                  }),
                                ),
                                street: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Street of the shipping address.',
                                  }),
                                ),
                              }),
                            ).annotate({ description: 'Address information.' }),
                          ),
                          dockId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Corresponding dock ID.',
                            }),
                          ),
                          friendlyName: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Friendly name.',
                            }),
                          ),
                          isPickupStore: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Indicates whether it is the pickup store.',
                            }),
                          ),
                        }).annotate({ description: 'Information on the pickup store.' }),
                      ),
                      polygonName: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Polygon name.' }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price in cents.',
                        }),
                      ),
                      shippingEstimate: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                        }),
                      ),
                      shippingEstimateDate: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Shipping estimate date.',
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Tax in cents.',
                        }),
                      ),
                      transitTime: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Transit time. For instance, "three business days" is represented `3bd`.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Information on available SLAs.' }),
                ),
              }),
            ).annotate({
              description:
                'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
            }),
          ),
          selectedAddresses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address ID.' }),
                ),
                addressType: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Type of address. For example, `Residential` or `Pickup`.',
                  }),
                ),
                city: Schema.optionalKey(
                  Schema.String.annotate({ description: 'City of the shipping address.' }),
                ),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address, in case it applies.',
                  }),
                ),
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  }),
                ),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(Schema.Number).annotate({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  }),
                ),
                isDisposable: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether address is disposable.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Neighborhood of the shipping address.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Postal code.' }),
                ),
                receiverName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the person who is going to receive the order.',
                  }),
                ),
                reference: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  }),
                ),
                state: Schema.optionalKey(
                  Schema.String.annotate({ description: 'State of the shipping address.' }),
                ),
                street: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Street of the shipping address.' }),
                ),
              }),
            ).annotate({
              description: 'Array with information on the selected addresses for the order.',
            }),
          ),
        }).annotate({ description: 'Shipping information pertinent to the order.' }),
      ),
      storeId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'ID of the store.' }),
      ),
      storePreferencesData: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
        }),
      ),
      subscriptionData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ description: 'Subscription information.' }),
      ),
      totalizers: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
        }),
      ),
      userProfileId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique ID associated with the customer profile.' }),
      ),
      userType: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'User type.' }),
      ),
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
        }),
      ),
    }),
  ),
})

export const patchApiCheckoutPubOrderFormOrderFormIdProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ignoreProfileData: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Indicates whether profile data should be ignored.' }),
    }),
  ),
})

export const postApiCheckoutPubOrderFormOrderFormIdTransactionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postApiCheckoutPubOrderFormsSimulationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
            Schema.withDecodingDefault(Effect.succeed([-47.924747467041016, -15.832582473754883])),
          )
          .annotate({
            description:
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
          }),
        items: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The SKU ID.', jsonSchemaExamples: ['1'] }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Three letter ISO code of the country of the shipping address.',
        }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            availability: Schema.optionalKey(
              Schema.String.annotate({ description: 'Availability.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the item.' })),
            listPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'List price in cents.' }),
            ),
            measurementUnit: Schema.optionalKey(
              Schema.String.annotate({ description: 'Measurement unit.' }),
            ),
            offerings: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Array containing offering information.',
              }),
            ),
            parentAssemblyBinding: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Parent assembly binding.' }),
            ),
            parentItemIndex: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Parent item index.',
              }),
            ),
            price: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Price in cents.' }),
            ),
            priceDefinition: Schema.optionalKey(
              Schema.Struct({
                calculatedSellingPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "Item's calculated unitary selling price in cents.",
                  }),
                ),
                sellingPrices: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      quantity: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Rounding quantity, meaning how many items are rounded to this value.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Value in cents for that specific rounding.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                  }),
                ),
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total value for all units of the item in cents.',
                  }),
                ),
              }).annotate({ description: 'Price information for all units of a specific item.' }),
            ),
            priceTags: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  identifier: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag identifier.' }),
                  ),
                  isPercentual: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicates whether price tag value is applied through a percentage.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Price tag name.' }),
                  ),
                  owner: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Identification of the responsible for the price tag.',
                    }),
                  ),
                  rawValue: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag raw value.',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag value.',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              }),
            ),
            priceValidUntil: Schema.optionalKey(
              Schema.String.annotate({ description: 'Price expiration date and time.' }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The quantity of the item the cart.',
              }),
            ),
            requestIndex: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Request index information.',
              }),
            ),
            rewardValue: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reward value in cents.',
              }),
            ),
            seller: Schema.optionalKey(
              Schema.String.annotate({ description: 'The seller responsible for the SKU.' }),
            ),
            sellerChain: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate({
                description:
                  'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              }),
            ),
            sellingPrice: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
              }),
            ),
            tax: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax value in cents.' }),
            ),
            unitMultiplier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Unit multiplier.' }),
            ),
          }),
        ).annotate({ description: 'Information on each item in the cart.' }),
      ),
      logisticsInfo: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            addressId: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Address ID.' }),
            ),
            deliveryChannels: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Delivery channel ID.' }),
                  ),
                }),
              ).annotate({ description: 'List of available delivery channels.' }),
            ),
            itemIndex: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Index of item in items array.',
              }),
            ),
            itemMetadata: Schema.optionalKey(
              Schema.Struct({
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      assemblyOptions: Schema.optionalKey(
                        Schema.Struct({
                          composition: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Composition information.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Item ID.' }),
                          ),
                          inputValues: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'Input values information.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Item name.' }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Indicates whether the item is required.',
                            }),
                          ),
                        }).annotate({ description: 'Assembly options information.' }),
                      ),
                      id: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                      seller: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Seller.' }),
                      ),
                    }),
                  ).annotate({
                    description: 'List of objects containing metadata on each item in the order.',
                  }),
                ),
              }).annotate({ description: 'Item metadata.' }),
            ),
            messages: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description:
                  'Array containing an object for each message generated by our servers while processing the request.',
              }),
            ),
            pickupPoints: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Array containing pickup points information.',
              }),
            ),
            purchaseConditions: Schema.optionalKey(
              Schema.Struct({
                itemPurchaseConditions: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                      listPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'List price in cents.',
                        }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price in cents.',
                        }),
                      ),
                      seller: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Seller.' }),
                      ),
                      sellerChain: Schema.optionalKey(
                        Schema.Array(Schema.Unknown).annotate({
                          description:
                            'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                        }),
                      ),
                      slas: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            availableDeliveryWindows: Schema.optionalKey(
                              Schema.Struct({
                                endDateUtc: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Delivery window ending day and time in UTC.',
                                  }),
                                ),
                                lisPrice: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window list price.',
                                  }),
                                ),
                                price: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window price.',
                                  }),
                                ),
                                startDateUtc: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Delivery window starting day and time in UTC.',
                                  }),
                                ),
                                tax: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window tax.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'This object contains information about the delivery window available to the shopper.',
                              }),
                            ),
                            deliveryChannel: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Delivery channel.' }),
                            ),
                            deliveryIds: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  courierId: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Courier ID.' }),
                                  ),
                                  courierName: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Courier name.' }),
                                  ),
                                  dockId: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Warehouse ID.' }),
                                  ),
                                  quantity: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Quantity.',
                                    }),
                                  ),
                                  warehouseId: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Warehouse ID.' }),
                                  ),
                                }),
                              ).annotate({ description: 'Information on each delivery ID.' }),
                            ),
                            deliveryWindow: Schema.optionalKey(
                              Schema.Struct({
                                endDateUtc: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Delivery window ending day and time in UTC.',
                                  }),
                                ),
                                lisPrice: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window list price.',
                                  }),
                                ),
                                price: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window price.',
                                  }),
                                ),
                                startDateUtc: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Delivery window starting day and time in UTC.',
                                  }),
                                ),
                                tax: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Delivery window tax.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'SLA ID.' }),
                            ),
                            listPrice: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'List price in cents.',
                              }),
                            ),
                            lockTTL: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Estimate date of delivery.' }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'SLA name.' }),
                            ),
                            pickupDistance: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Pickup point distance.',
                              }),
                            ),
                            pickupPointId: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Pickup point ID.',
                              }),
                            ),
                            pickupStoreInfo: Schema.optionalKey(
                              Schema.Struct({
                                additionalInfo: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Additional information.',
                                  }),
                                ),
                                address: Schema.optionalKey(
                                  Schema.NullOr(Schema.Struct({})).annotate({
                                    description: 'Address information.',
                                  }),
                                ),
                                dockId: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Corresponding dock ID.',
                                  }),
                                ),
                                friendlyName: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Friendly name.',
                                  }),
                                ),
                                isPickupStore: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description: 'Indicates whether it is the pickup store.',
                                  }),
                                ),
                              }).annotate({ description: 'Information on the pickup store.' }),
                            ),
                            polygonName: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Polygon name.',
                              }),
                            ),
                            price: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Price in cents.',
                              }),
                            ),
                            shippingEstimate: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                              }),
                            ),
                            shippingEstimateDate: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Shipping estimate date.',
                              }),
                            ),
                            tax: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Tax in cents.',
                              }),
                            ),
                            transitTime: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Transit time. For instance, "three business days" is represented as `3bd`.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Information on available SLAs.' }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'List of objects containing purchase condition information on each item in the order.',
                  }),
                ),
              }).annotate({ description: 'Purchase conditions information.' }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
            ),
            selectedDeliveryChannel: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
              }),
            ),
            selectedSla: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Selected SLA. For example, `"normal"` or `"express"`.',
              }),
            ),
            shipsTo: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'List of countries that the item may be shipped to.',
              }),
            ),
            slas: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  availableDeliveryWindows: Schema.optionalKey(
                    Schema.Struct({
                      endDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Delivery window ending day and time in UTC.',
                        }),
                      ),
                      lisPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window list price.',
                        }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window price.',
                        }),
                      ),
                      startDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Delivery window starting day and time in UTC.',
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window tax.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'This object contains information about the delivery window available to the shopper.',
                    }),
                  ),
                  deliveryChannel: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Delivery channel.' }),
                  ),
                  deliveryIds: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        courierId: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Courier ID.' }),
                        ),
                        courierName: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Courier name.' }),
                        ),
                        dockId: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Warehouse ID.' }),
                        ),
                        quantity: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Quantity.',
                          }),
                        ),
                        warehouseId: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Warehouse ID.' }),
                        ),
                      }),
                    ).annotate({ description: 'Information on each delivery ID.' }),
                  ),
                  deliveryWindow: Schema.optionalKey(
                    Schema.Struct({
                      endDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Delivery window ending day and time in UTC.',
                        }),
                      ),
                      lisPrice: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window list price.',
                        }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window price.',
                        }),
                      ),
                      startDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Delivery window starting day and time in UTC.',
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Delivery window tax.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                    }),
                  ),
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'SLA ID.' })),
                  listPrice: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'List price in cents.',
                    }),
                  ),
                  lockTTL: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Estimate date of delivery.' }),
                  ),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'SLA name.' })),
                  pickupDistance: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Pickup point distance.',
                    }),
                  ),
                  pickupPointId: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Pickup point ID.' }),
                  ),
                  pickupStoreInfo: Schema.optionalKey(
                    Schema.Struct({
                      additionalInfo: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Additional information.',
                        }),
                      ),
                      address: Schema.optionalKey(
                        Schema.NullOr(Schema.Struct({})).annotate({
                          description: 'Address information.',
                        }),
                      ),
                      dockId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Corresponding dock ID.',
                        }),
                      ),
                      friendlyName: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Friendly name.' }),
                      ),
                      isPickupStore: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether it is the pickup store.',
                        }),
                      ),
                    }).annotate({ description: 'Information on the pickup store.' }),
                  ),
                  polygonName: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Polygon name.' }),
                  ),
                  price: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price in cents.',
                    }),
                  ),
                  shippingEstimate: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                    }),
                  ),
                  shippingEstimateDate: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Shipping estimate date.',
                    }),
                  ),
                  tax: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Tax in cents.' }),
                  ),
                  transitTime: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Transit time. For instance, "three business days" is represented as `3bd`.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Information on available SLAs.' }),
            ),
            subscriptionData: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description: 'Subscription information.',
              }),
            ),
            totals: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(Schema.String.annotate({ description: 'Total ID.' })),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'Total name.' })),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total value.' }),
                  ),
                }),
              ).annotate({ description: 'Information on order totals.' }),
            ),
          }),
        ).annotate({
          description:
            'Array with logistics information on each item of the `items` array in the `orderForm`.',
        }),
      ),
      marketingData: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({
          description:
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        }),
      ),
      paymentData: Schema.optionalKey(
        Schema.Struct({
          availableAccounts: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Available accounts.' }),
          ),
          availableAssociations: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Available associations.' }),
          ),
          availableTokens: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Available tokens.' }),
          ),
          giftCardMessages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Array of gift card messages.' }),
          ),
          giftCards: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Gift card information, if it applies to the order.',
            }),
          ),
          installmentOptions: Schema.optionalKey(
            Schema.Struct({
              bin: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Bin.' }),
              ),
              installments: Schema.optionalKey(
                Schema.Struct({
                  count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Count information.',
                    }),
                  ),
                  hasInterestRate: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether the payment has interest.',
                    }),
                  ),
                  interestRate: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Interest rate value.',
                    }),
                  ),
                  sellerMerchantInstallments: Schema.optionalKey(
                    Schema.Array(Schema.Unknown).annotate({
                      description: 'Seller merchant installments information.',
                    }),
                  ),
                  total: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Value of the order without the interest rate. The value is shown without separating cents.',
                    }),
                  ),
                }).annotate({ description: 'Installments information.' }),
              ),
              paymentGroupName: Schema.optionalKey(
                Schema.String.annotate({ description: 'Payment group name.' }),
              ),
              paymentName: Schema.optionalKey(
                Schema.String.annotate({ description: 'Payment name.' }),
              ),
              paymentSystem: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Payment system identification.',
                }),
              ),
              value: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total value assigned to this payment.',
                }),
              ),
            }).annotate({ description: 'Installment options information.' }),
          ),
          paymentSystems: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                availablePayments: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Availability of payment.',
                  }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description.' }),
                ),
                displayDocument: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether a document is shown.',
                  }),
                ),
                dueDate: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Payment due date.' }),
                ),
                groupName: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Payment group name.' }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Payment system ID.',
                  }),
                ),
                isCustom: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Indicates whether it is custom.' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Payment system name.' }),
                ),
                requiresAuthentication: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether a authentication is required.',
                  }),
                ),
                requiresDocument: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates whether a document is required.',
                  }),
                ),
                stringId: Schema.optionalKey(Schema.String.annotate({ description: 'String ID.' })),
                template: Schema.optionalKey(Schema.String.annotate({ description: 'Template.' })),
                validator: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description: 'Payment system validator.',
                  }),
                ),
              }),
            ).annotate({ description: 'Information on payment systems.' }),
          ),
          payments: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'Information on each payment.' }),
          ),
        }).annotate({ description: 'Payment data information.' }),
      ),
      postalCode: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Postal Code.' }),
      ),
      ratesAndBenefitsData: Schema.optionalKey(
        Schema.Struct({
          rateAndBenefitsIdentifiers: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'List with rates and benefits identifiers.',
            }),
          ),
          teaser: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'List with rates and benefits teasers.',
            }),
          ),
        }).annotate({ description: 'Information on rates and benefits that apply to the order.' }),
      ),
      selectableGifts: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'Array containing the data of the item selected as a gift.',
        }),
      ),
    }),
  ),
})

export const putApiCheckoutPubOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
          id: Schema.String.annotate({ description: 'The SKU ID.', jsonSchemaExamples: ['123'] }),
          isGift: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Indicates whether the order is a gift.',
          }),
          itemAttachment: Schema.optionalKey(
            Schema.Struct({
              content: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Content referring to the customization requested by the customer.',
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
            description: 'The quantity of items of this specific SKU in the cart to be simulated.',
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
        utmMedium: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPC'))).annotate({
          description: 'UTM medium.',
        }),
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
            ).annotate({ description: 'Indicates whether this payment system has been selected.' }),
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
                description: 'Reference value for calculating interest rates, in case it applies.',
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
              description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
              jsonSchemaExamples: ['residential'],
            }),
          ),
          city: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Rio de Janeiro')),
          ).annotate({ description: 'City of the shipping address.' }),
          complement: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('3rd floor')),
          ).annotate({ description: 'Complement to the shipping address in case it applies.' }),
          country: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('BRA'))).annotate({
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
          number: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('300'))).annotate({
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
            lockTTL: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('8d'))).annotate({
              description: 'Logistics reservation waiting time.',
            }),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderForm: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'This is `null` since this request does not depend on any previously existing orderForm information in the platform.',
        }),
      ),
      orders: Schema.Array(
        Schema.Struct({
          allowCancelation: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether cancelation is allowed.' }),
          ),
          allowChangeSeller: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether seller changing is allowed.',
            }),
          ),
          allowEdition: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether edition is allowed.' }),
          ),
          checkedInPickupPointId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Checked in pickuppoint.' }),
          ),
          clientProfileData: Schema.optionalKey(
            Schema.Struct({
              corporateDocument: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Corporate document, if the customer is a legal entity.',
                }),
              ),
              corporateName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Company name, if the customer is a legal entity.',
                }),
              ),
              corporatePhone: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Corporate phone number, if the customer is a legal entity.',
                }),
              ),
              customerClass: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
              ),
              document: Schema.optionalKey(
                Schema.String.annotate({ description: 'Document informed by the customer.' }),
              ),
              documentType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of the document informed by the customer.',
                }),
              ),
              email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address.' })),
              firstName: Schema.optionalKey(Schema.String.annotate({ description: 'First name.' })),
              isCorporate: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether the customer is a legal entity.',
                }),
              ),
              lastName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name.' })),
              phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone number.' })),
              profileCompleteOnLoading: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether profile is complete on loading.',
                }),
              ),
              profileErrorOnLoading: Schema.optionalKey(
                Schema.NullOr(Schema.Boolean).annotate({
                  description: 'Indicates whether profile presents error on loading.',
                }),
              ),
              stateInscription: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'State inscription, if the customer is a legal entity.',
                }),
              ),
              tradeName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Trade name, if the customer is a legal entity.',
                }),
              ),
            }).annotate({ description: "Customer's profile information." }),
          ),
          creationDate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Creation date.' }),
          ),
          followUpEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Follow up email address.' }),
          ),
          hostName: Schema.optionalKey(Schema.String.annotate({ description: 'Host name.' })),
          isCheckedIn: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Indicates whether order is checked in.' }),
          isCompleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether order is completed.' }),
          ),
          isUserDataVisible: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether user data is visible.' }),
          ),
          itemMetadata: Schema.optionalKey(
            Schema.Struct({
              items: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    detailUrl: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Detail URL.' }),
                    ),
                    ean: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'European Article Number.',
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                    imageUrl: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Image URL.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Product name.' }),
                    ),
                    productId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Product ID.' }),
                    ),
                    refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
                    seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
                    skuName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'SKU name.' }),
                    ),
                  }),
                ).annotate({
                  description: 'List of objects containing metadata on each item in the order.',
                }),
              ),
            }).annotate({ description: 'Item metadata.' }),
          ),
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                additionalInfo: Schema.optionalKey(
                  Schema.Struct({
                    brandId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Brand ID.' }),
                    ),
                    brandName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Brand name.' }),
                    ),
                    dimension: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'Dimension.' }),
                    ),
                    offeringInfo: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Offering information.',
                      }),
                    ),
                    offeringType: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'Offering type.' }),
                    ),
                    offeringTypeId: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'Offering type ID.' }),
                    ),
                  }).annotate({ description: 'Additional information.' }),
                ),
                attachments: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Array containing information on attachments.',
                  }),
                ),
                availability: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Availability' }),
                ),
                bundleItems: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Service identifier.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Service name.' }),
                      ),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Service price in cents.',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Service type.' }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Information on services sold along with the SKU. Example: a gift package.',
                  }),
                ),
                detailUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Detail URL.' }),
                ),
                ean: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'European Article Number.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the item.' })),
                imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
                isGift: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Indicates whether item is a gift.' }),
                ),
                listPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'List price in cents.',
                  }),
                ),
                manualPrice: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Manual price in cents.',
                  }),
                ),
                manualPriceAppliedBy: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'User that applied the manual price, if that is the case.',
                  }),
                ),
                manufacturerCode: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Manufacturer code.' }),
                ),
                measurementUnit: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Measurement unit' }),
                ),
                modalType: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Modal type.' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Product name.' })),
                parentAssemblyBinding: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Parent assembly binding.',
                  }),
                ),
                parentItemIndex: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Parent item index.',
                  }),
                ),
                preSaleDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Presale date.' }),
                ),
                price: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Price in cents.' }),
                ),
                priceDefinition: Schema.optionalKey(
                  Schema.Struct({
                    calculatedSellingPrice: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: "Item's calculated unitary selling price in cents.",
                      }),
                    ),
                    sellingPrices: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          quantity: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Rounding quantity, meaning how many items are rounded to this value.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Value in cents for that specific rounding.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description:
                          'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                      }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total value for all units of the item in cents.',
                      }),
                    ),
                  }).annotate({
                    description: 'Price information for all units of a specific item.',
                  }),
                ),
                priceTags: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      identifier: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Price tag identifier.' }),
                      ),
                      isPercentual: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Indicates whether price tag value is applied through a percentage.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Price tag name.' }),
                      ),
                      rawValue: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price tag raw value.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price tag value.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                  }),
                ),
                priceValidUntil: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Price expiration date and time.' }),
                ),
                productCategories: Schema.optionalKey(
                  Schema.Struct({
                    '{ID}': Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Product category corresponding to the ID in the field key.',
                      }),
                    ),
                  }).annotate({
                    description: 'Object, where each field is an ID from `productCategoryIds`.',
                  }),
                ),
                productCategoryIds: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product category IDs.' }),
                ),
                productId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product ID.' }),
                ),
                productRefId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product Ref ID.' }),
                ),
                quantity: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
                ),
                refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
                rewardValue: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Reward value in cents.',
                  }),
                ),
                seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
                sellerChain: Schema.optionalKey(
                  Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate({
                    description:
                      'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                  }),
                ),
                sellingPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                  }),
                ),
                skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
                tax: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Tax value in cents.',
                  }),
                ),
                uniqueId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique ID.' })),
                unitMultiplier: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Unit multiplier' }),
                ),
              }),
            ).annotate({ description: 'Information on each item in the order.' }),
          ),
          lastChange: Schema.optionalKey(Schema.String.annotate({ description: 'Last change.' })),
          merchantName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Merchant name.' }),
          ),
          orderFormCreationDate: Schema.optionalKey(
            Schema.String.annotate({ description: '`orderForm` creation date.' }),
          ),
          orderGroup: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Order group. Orders that involve different sellers are split into different orders of a same order group.',
            }),
          ),
          orderId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the order in the Order Management System (OMS).',
            }),
          ),
          paymentData: Schema.optionalKey(
            Schema.Struct({
              giftCards: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    balance: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Gift card balance in cents.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Gift card ID.' }),
                    ),
                    inUse: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Indicates whether gift card is in use.',
                      }),
                    ),
                    isSpecialCard: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Indicates whether gift card is special.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Gift card name.' }),
                    ),
                    redemptionCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Gift card redemption code.' }),
                    ),
                    value: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Gift card value in cents.',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Gift card information, if it applies to the order.' }),
              ),
              transactions: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    isActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Indicates whether transaction is active.',
                      }),
                    ),
                    merchantName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Merchant name.' }),
                    ),
                    payments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          accountId: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Account ID.' }),
                          ),
                          bin: Schema.optionalKey(Schema.String.annotate({ description: 'Bin.' })),
                          installments: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of installments.',
                            }),
                          ),
                          paymentSystem: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Payment system.' }),
                          ),
                          referenceValue: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Value including interest, in case it applies. Displayed in cents.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Information on each payment.' }),
                    ),
                    sharedTransaction: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Indicates whather transaction is shared.',
                      }),
                    ),
                    transactionId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Transaction ID.' }),
                    ),
                  }),
                ).annotate({
                  description: 'Information on each transaction pertinent to the order.',
                }),
              ),
            }).annotate({ description: "Information on the order's payment." }),
          ),
          ratesAndBenefitsData: Schema.optionalKey(
            Schema.Struct({
              rateAndBenefitsIdentifiers: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'List with rates and benefits identifiers.',
                }),
              ),
              teaser: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'List with rates and benefits teasers.',
                }),
              ),
            }).annotate({
              description: 'Information on rates and benefits that apply to the order.',
            }),
          ),
          roundingError: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Rounding error.' }),
          ),
          salesAssociateId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Sales Associate (Seller) identification code.',
            }),
          ),
          salesChannel: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sales channel.' }),
          ),
          sellerOrderId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the order in the seller.',
            }),
          ),
          sellers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Seller ID.' })),
                logo: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Seller logo.' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Seller name.' })),
              }),
            ).annotate({ description: 'Information on each seller.' }),
          ),
          shippingData: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.Struct({
                  addressId: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Address ID.' }),
                  ),
                  addressType: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Type of address. For example, `Residential` or `Pickup`.',
                    }),
                  ),
                  city: Schema.optionalKey(
                    Schema.String.annotate({ description: 'City of the shipping address.' }),
                  ),
                  complement: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Complement to the shipping address, in case it applies.',
                    }),
                  ),
                  country: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    }),
                  ),
                  geoCoordinates: Schema.optionalKey(
                    Schema.Array(Schema.Number).annotate({
                      description:
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                    }),
                  ),
                  isDisposable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether address is disposable.',
                    }),
                  ),
                  neighborhood: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Neighborhood of the shipping address.',
                    }),
                  ),
                  number: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                    }),
                  ),
                  postalCode: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Postal code.' }),
                  ),
                  receiverName: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Name of the person who is going to receive the order.',
                    }),
                  ),
                  reference: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    }),
                  ),
                  state: Schema.optionalKey(
                    Schema.String.annotate({ description: 'State of the shipping address.' }),
                  ),
                  street: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Street of the shipping address.' }),
                  ),
                }).annotate({ description: 'Address information.' }),
              ),
              availableAddresses: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    addressId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Address ID.' }),
                    ),
                    addressType: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Type of address. For example, `Residential` or `Pickup`.',
                      }),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.annotate({ description: 'City of the shipping address.' }),
                    ),
                    complement: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Complement to the shipping address, in case it applies.',
                      }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Three letter ISO code of the country of the shipping address.',
                      }),
                    ),
                    geoCoordinates: Schema.optionalKey(
                      Schema.Array(Schema.Number).annotate({
                        description:
                          'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      }),
                    ),
                    isDisposable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Indicates whether address is disposable.',
                      }),
                    ),
                    neighborhood: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Neighborhood of the shipping address.',
                      }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Number of the building, house or apartment in the shipping address.',
                      }),
                    ),
                    postalCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Postal code.' }),
                    ),
                    receiverName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Name of the person who is going to receive the order.',
                      }),
                    ),
                    reference: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Complement that might help locate the shipping address more precisely in case of delivery.',
                      }),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.annotate({ description: 'State of the shipping address.' }),
                    ),
                    street: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Street of the shipping address.' }),
                    ),
                  }),
                ).annotate({
                  description: 'Array with information on the available addresses for the order.',
                }),
              ),
              logisticsInfo: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    addressId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Address ID.' }),
                    ),
                    deliveryChannels: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Delivery channel ID.' }),
                          ),
                        }),
                      ).annotate({ description: 'List of available delivery channels.' }),
                    ),
                    itemId: Schema.optionalKey(Schema.String.annotate({ description: 'Item ID.' })),
                    itemIndex: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Index corresponding to the position of the object in the `items` array.',
                      }),
                    ),
                    selectedDeliveryChannel: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Delivery channel selected by the customer.',
                      }),
                    ),
                    selectedSla: Schema.optionalKey(
                      Schema.String.annotate({ description: 'SLA selected by the customer.' }),
                    ),
                    shipsTo: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Three letter country code.' }),
                      ).annotate({
                        description: 'List of countries that the item may be shipped to.',
                      }),
                    ),
                    slas: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          deliveryChannel: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Delivery channel.' }),
                          ),
                          deliveryIds: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                courierId: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Courier ID.' }),
                                ),
                                courierName: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Courier name.' }),
                                ),
                                dockId: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Warehouse ID.' }),
                                ),
                                quantity: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Quantity.',
                                  }),
                                ),
                                warehouseId: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Warehouse ID.' }),
                                ),
                              }),
                            ).annotate({ description: 'Information on each delivery ID.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SLA ID.' }),
                          ),
                          listPrice: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'List price in cents.',
                            }),
                          ),
                          lockTTL: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Estimate date of delivery.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SLA name.' }),
                          ),
                          pickupDistance: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Pickup point distance.',
                            }),
                          ),
                          pickupPointId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Pickup point ID.',
                            }),
                          ),
                          pickupStoreInfo: Schema.optionalKey(
                            Schema.Struct({
                              additionalInfo: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'Additional information.',
                                }),
                              ),
                              address: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.Struct({
                                    addressType: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'Type of address. For example, `Residential` or `Pickup`.',
                                      }),
                                    ),
                                    city: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'City of the shipping address.',
                                      }),
                                    ),
                                    complement: Schema.optionalKey(
                                      Schema.NullOr(Schema.String).annotate({
                                        description:
                                          'Complement to the shipping address, in case it applies.',
                                      }),
                                    ),
                                    country: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'Three letter ISO code of the country of the shipping address.',
                                      }),
                                    ),
                                    geoCoordinates: Schema.optionalKey(
                                      Schema.Array(Schema.Number).annotate({
                                        description:
                                          'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                      }),
                                    ),
                                    neighborhood: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Neighborhood of the shipping address.',
                                      }),
                                    ),
                                    number: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'Number of the building, house or apartment in the shipping address.',
                                      }),
                                    ),
                                    postalCode: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Postal code.' }),
                                    ),
                                    reference: Schema.optionalKey(
                                      Schema.NullOr(Schema.String).annotate({
                                        description:
                                          'Complement that might help locate the shipping address more precisely in case of delivery.',
                                      }),
                                    ),
                                    state: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'State of the shipping address.',
                                      }),
                                    ),
                                    street: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Street of the shipping address.',
                                      }),
                                    ),
                                  }),
                                ).annotate({ description: 'Address information.' }),
                              ),
                              dockId: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'Corresponding dock ID.',
                                }),
                              ),
                              friendlyName: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'Friendly name.',
                                }),
                              ),
                              isPickupStore: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Indicates whether it is the pickup store.',
                                }),
                              ),
                            }).annotate({ description: 'Information on the pickup store.' }),
                          ),
                          polygonName: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({ description: 'Polygon name.' }),
                          ),
                          price: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Price in cents.',
                            }),
                          ),
                          shippingEstimate: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                            }),
                          ),
                          shippingEstimateDate: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Shipping estimate date.',
                            }),
                          ),
                          tax: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Tax in cents.',
                            }),
                          ),
                          transitTime: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Transit time. For instance, "three business days" is represented `3bd`.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Information on available SLAs.' }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
                }),
              ),
              selectedAddresses: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    addressId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Address ID.' }),
                    ),
                    addressType: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Type of address. For example, `Residential` or `Pickup`.',
                      }),
                    ),
                    city: Schema.optionalKey(
                      Schema.String.annotate({ description: 'City of the shipping address.' }),
                    ),
                    complement: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Complement to the shipping address, in case it applies.',
                      }),
                    ),
                    country: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Three letter ISO code of the country of the shipping address.',
                      }),
                    ),
                    geoCoordinates: Schema.optionalKey(
                      Schema.Array(Schema.Number).annotate({
                        description:
                          'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      }),
                    ),
                    isDisposable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Indicates whether address is disposable.',
                      }),
                    ),
                    neighborhood: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Neighborhood of the shipping address.',
                      }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Number of the building, house or apartment in the shipping address.',
                      }),
                    ),
                    postalCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Postal code.' }),
                    ),
                    receiverName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Name of the person who is going to receive the order.',
                      }),
                    ),
                    reference: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Complement that might help locate the shipping address more precisely in case of delivery.',
                      }),
                    ),
                    state: Schema.optionalKey(
                      Schema.String.annotate({ description: 'State of the shipping address.' }),
                    ),
                    street: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Street of the shipping address.' }),
                    ),
                  }),
                ).annotate({
                  description: 'Array with information on the selected addresses for the order.',
                }),
              ),
            }).annotate({ description: 'Shipping information pertinent to the order.' }),
          ),
          state: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'State.' }),
          ),
          storeId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Store ID.' }),
          ),
          timeZoneCreationDate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Time zone creation date.' }),
          ),
          timeZoneLastChange: Schema.optionalKey(
            Schema.String.annotate({ description: 'Time zone last change.' }),
          ),
          totals: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Total ID.' })),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Total name.' })),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Total value.' }),
                ),
              }),
            ).annotate({ description: 'Information on order totals.' }),
          ),
          userType: Schema.optionalKey(Schema.String.annotate({ description: 'User type.' })),
          value: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Value of the order.' }),
          ),
        }),
      ).annotate({ description: 'Information on each of the orders created.' }),
      transactionData: Schema.optionalKey(
        Schema.Struct({
          gatewayCallbackTemplatePath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Template of the gateway callback path, which may later be used to send information about the transaction.',
            }),
          ),
          merchantTransactions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'ID of the seller.' }),
                ),
                merchantName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the merchant responsible for the sale.',
                  }),
                ),
                payments: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      accountId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Account ID.' }),
                      ),
                      bin: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Payment bin.' }),
                      ),
                      giftCardId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Gift card ID.' }),
                      ),
                      giftCardProvider: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Gift card provider.',
                        }),
                      ),
                      giftCardRedemptionCode: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Gift card redemption code.',
                        }),
                      ),
                      paymentSystem: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Payment system.' }),
                      ),
                      referenceValue: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Reference value over which interests may be applied.',
                        }),
                      ),
                      tokenId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({ description: 'Token ID.' }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Total value to be paid in this payment.',
                        }),
                      ),
                    }),
                  ).annotate({
                    description: 'Information on each payment pertinent to the transaction.',
                  }),
                ),
                transactionId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'ID of the transaction in the platform.' }),
                ),
              }),
            ).annotate({ description: 'Information on each merchant transaction.' }),
          ),
          receiverUri: Schema.optionalKey(Schema.String.annotate({ description: 'Receiver URI.' })),
        }).annotate({
          description: 'Information on each transaction pertinent to the order placed.',
        }),
      ),
    }),
  ),
})

export const getApiCheckoutPubPickupPointsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
        Schema.withDecodingDefaultType(Effect.succeed([-47.924747467041016, -15.832582473754883])),
      ),
      postalCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234000'))),
      countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('BRA'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiCheckoutPubPostalCodeCountryCodePostalCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('BRA'))),
      postalCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234000'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiCheckoutPubProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('clark.kent@examplemail.com')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      availableAccounts: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'Available accounts.' }),
      ),
      availableAddresses: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            addressId: Schema.optionalKey(Schema.String.annotate({ description: 'Address ID.' })),
            addressType: Schema.optionalKey(
              Schema.String.annotate({ description: 'Address type.' }),
            ),
            city: Schema.optionalKey(
              Schema.String.annotate({ description: 'City of the address.' }),
            ),
            complement: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Complement to the address.' }),
            ),
            country: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Country of the address. ISO three-letter code.',
              }),
            ),
            geoCoordinates: Schema.optionalKey(
              Schema.Array(Schema.Number).annotate({
                description:
                  'Array containing two floats with geocoordinates, first longitude, then latitude.',
              }),
            ),
            isDisposable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether address is disposable.' }),
            ),
            neighborhood: Schema.optionalKey(
              Schema.String.annotate({ description: 'Neighborhood of the address.' }),
            ),
            number: Schema.optionalKey(
              Schema.String.annotate({ description: 'Number of the address.' }),
            ),
            receiverName: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the receiver.' }),
            ),
            reference: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Reference that may help in the location of the address.',
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.annotate({ description: 'State of the address.' }),
            ),
            street: Schema.optionalKey(
              Schema.String.annotate({ description: 'Street of the address.' }),
            ),
          }),
        ).annotate({ description: 'Information on each available address.' }),
      ),
      isComplete: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates whether customer profile is complete.' }),
      ),
      profileProvider: Schema.optionalKey(
        Schema.String.annotate({ description: 'Profile provider.' }),
      ),
      userProfile: Schema.Struct({
        corporateDocument: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Document. Used for corporate clients.',
          }),
        ),
        corporateName: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Name of the company. Used for corporate clients.',
          }),
        ),
        corporatePhone: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Telephone number. Used for corporate clients.',
          }),
        ),
        customerClass: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Customer class.' }),
        ),
        document: Schema.optionalKey(Schema.String.annotate({ description: 'Document.' })),
        documentType: Schema.optionalKey(Schema.String.annotate({ description: 'Document type.' })),
        email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address.' })),
        firstName: Schema.optionalKey(Schema.String.annotate({ description: 'First name.' })),
        isCorporate: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({ description: 'Indicates whether client is corporate.' }),
        lastName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name.' })),
        phone: Schema.optionalKey(Schema.String.annotate({ description: 'Telephone number.' })),
        profileCompleteOnLoading: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Profile complete when loading.' }),
        ),
        profileErrorOnLoading: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'Profile error when loading.' }),
        ),
        stateInscription: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'State inscription. Used for corporate clients.',
          }),
        ),
        tradeName: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Trade name. Used for corporate clients.',
          }),
        ),
      }).annotate({ description: 'Customer profile information.' }),
      userProfileId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique ID associated with the customer profile.' }),
      ),
    }),
  ),
})

export const getApiCheckoutPubRegionsRegionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      regionId: Schema.String.annotate({
        jsonSchemaExamples: ['v2.1BB18CE648B5111D0933734ED83EC783'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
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
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
        Schema.withDecodingDefaultType(Effect.succeed([-47.924747467041016, -15.832582473754883])),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ description: 'Region ID.' })),
      sellers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Seller ID.' })),
            logo: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Seller logo.' }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Seller name.' })),
          }),
        ).annotate({
          description: 'Array with information on each seller retrieved for the given region.',
        }),
      ),
    }),
  ),
})

export const getApiCheckoutPvtConfigurationOrderFormHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postApiCheckoutPvtConfigurationOrderFormHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateorderFormconfigurationRequestSchema),
})

export const getApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiCheckoutPvtConfigurationWindowToChangeSellerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(WaitingTimeSchema),
})

export const getCheckoutChangeToAnonymousUserOrderFormIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderFormId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})
