import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PriceChangeRequestSchema,
  SetsinglecustomfieldvalueRequestSchema,
  UpdateorderFormconfigurationRequestSchema,
  WaitingTimeSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .post(
    '/api/checkout/pub/gatewayCallback/:orderGroup',
    describeRoute({
      deprecated: false,
      description:
        "Order processing callback request, which is made after an order's payment is approved.\n\r\n\r> This request has to be made until five minutes after the [Place order](https://developers.vtex.com/docs/api-reference/checkout-api#put-/api/checkout/pub/orders) or [Place order from existing cart](https://developers.vtex.com/docs/api-reference/checkout-api#post-/api/checkout/pub/orderForm/-orderFormId-/transaction) request has been made, or else, the order will not be processed.",
      operationId: 'ProcessOrder',
      responses: {
        '200': { content: { 'application/json': { example: {} } }, description: 'OK' },
        '500': {
          content: {
            'application/json': {
              example: {
                error: {
                  code: '001',
                  exception: null,
                  message:
                    'Seu pagamento não foi autorizado. Falha ao enviar os dados de pagamento. Favor entrar em contato com o SAC ou utilizar outra forma de pagamento. *** ',
                },
                operationId: 'a231ed11-255b-4ea0-96c3-1790e1b27f7e',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object(
                        {
                          code: Type.Optional(Type.String({ description: 'Error code.' })),
                          exception: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Error exception.' }),
                              Type.Null(),
                            ]),
                          ),
                          message: Type.Optional(Type.String({ description: 'Error message.' })),
                        },
                        { description: 'Information on the error.' },
                      ),
                    ),
                    operationId: Type.Optional(Type.String({ description: 'Operation ID.' })),
                  }),
                ),
              ),
            },
          },
          description: 'Internal Server Error',
        },
      },
      security: [],
      summary: 'Process order',
      tags: ['Order placement'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ orderGroup: Type.Optional(Type.String({ default: '123456789' })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm',
    describeRoute({
      deprecated: false,
      description:
        'You can use this request to get your current shopping cart information (`orderFormId`) or to create a new cart.\r\n\r\n**Important**: To create a new empty shopping cart you need to send this request with the query param `forceNewCart=true`.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` obtained in response is the identification code of the newly created cart.\n\r\n\r> This request has a time out of 45 seconds.',
      operationId: 'CreateANewCart',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: {
                  corporateDocument: null,
                  corporateName: null,
                  corporatePhone: null,
                  customerClass: null,
                  document: null,
                  documentType: null,
                  email: null,
                  firstName: null,
                  isCorporate: false,
                  lastName: null,
                  phone: null,
                  profileCompleteOnLoading: null,
                  profileErrorOnLoading: null,
                  stateInscription: null,
                  tradeName: null,
                },
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: null,
                items: [],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: '9ceee0fde6db489fbc682a0e2ab13a86',
                paymentData: {
                  availableAccounts: [],
                  availableTokens: [],
                  giftCardMessages: [],
                  giftCards: [],
                  installmentOptions: [],
                  paymentSystems: [],
                  payments: [],
                },
                ratesAndBenefitsData: null,
                salesChannel: '1',
                selectableGifts: [],
                sellers: [],
                shippingData: null,
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [],
                userProfileId: null,
                userType: null,
                value: 0,
              },
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Get current or create a new cart',
      tags: ['Shopping cart'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId',
    describeRoute({
      deprecated: false,
      description:
        'Use this request to get all information associated to a given shopping  cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 45 seconds.',
      operationId: 'GetCartInformationById',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: {
                  corporateDocument: null,
                  corporateName: null,
                  corporatePhone: null,
                  customerClass: null,
                  document: '12345678900',
                  documentType: 'cpf',
                  email: 'clark.kent@examplemail.com',
                  firstName: 'Clark',
                  isCorporate: false,
                  lastName: 'Kent',
                  phone: '+5500123456789',
                  profileCompleteOnLoading: false,
                  profileErrorOnLoading: false,
                  stateInscription: null,
                  tradeName: null,
                },
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: {
                  items: [
                    {
                      assemblyOptions: [],
                      detailUrl: '/racao-royal-canin-feline-urinary/p',
                      ean: '123456789',
                      id: '1',
                      imageUrl:
                        'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                      name: 'Ração Royal Canin Feline Urinary 500g',
                      productId: '1',
                      refId: '0001',
                      seller: '1',
                      skuName: 'Ração Royal Canin Feline Urinary 500g',
                    },
                  ],
                },
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000000',
                      brandName: 'Royal Canin',
                      offeringInfo: null,
                      offeringType: null,
                      offeringTypeId: null,
                    },
                    assemblies: [],
                    attachmentOfferings: [],
                    attachments: [],
                    availability: 'available',
                    bundleItems: [],
                    components: [],
                    detailUrl: '/racao-royal-canin-feline-urinary/p',
                    ean: '123456789',
                    id: '1',
                    imageUrl:
                      'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                    isGift: false,
                    listPrice: 30000,
                    manualPrice: null,
                    manufacturerCode: null,
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Ração Royal Canin Feline Urinary 500g',
                    offerings: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 15000,
                    priceTags: [],
                    priceValidUntil: '2021-02-27T14:59:00.8288784Z',
                    productCategories: { '1': 'Alimentação', '10': 'Ração Seca' },
                    productCategoryIds: '/1/10/',
                    productId: '1',
                    productRefId: '',
                    quantity: 1,
                    refId: '0001',
                    rewardValue: 0,
                    seller: '1',
                    sellerChain: ['1'],
                    sellingPrice: 15000,
                    skuName: 'Ração Royal Canin Feline Urinary 500g',
                    tax: 0,
                    uniqueId: 'E0F2B7AF5CD74D668F1E27537206912C',
                    unitMultiplier: 1,
                  },
                ],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: 'ede846222cd44046ba6c638442c3505a',
                paymentData: {
                  availableAccounts: [],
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
                              total: 15000,
                              value: 15000,
                            },
                          ],
                          total: 15000,
                          value: 15000,
                        },
                        {
                          count: 2,
                          hasInterestRate: false,
                          interestRate: 0,
                          sellerMerchantInstallments: [
                            {
                              count: 2,
                              hasInterestRate: false,
                              id: 'LOJADOBRENO',
                              interestRate: 0,
                              total: 15000,
                              value: 7500,
                            },
                          ],
                          total: 15000,
                          value: 7500,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '2',
                      value: 15000,
                    },
                  ],
                  paymentSystems: [
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2020-03-05T14:59:00.7879306Z',
                      groupName: 'creditCardPaymentGroup',
                      id: 2,
                      isCustom: false,
                      name: 'Visa',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '2',
                      template: 'creditCardPaymentGroup-template',
                      validator: {
                        cardCodeMask: '999',
                        cardCodeRegex: '^[0-3]{8}$',
                        mask: '9999 9999 9999 9999',
                        regex: '^2[1-8]{17}$',
                        useBillingAddress: true,
                        useCardHolderName: true,
                        useCvv: true,
                        useExpirationDate: true,
                        weights: [2, 1, 2, 1, 2, 1],
                      },
                    },
                  ],
                  payments: [],
                },
                ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                salesChannel: '1',
                selectableGifts: [],
                sellers: [{ id: '1', logo: '', name: 'lojadobreno' }],
                shippingData: {
                  address: null,
                  availableAddresses: [],
                  logisticsInfo: [
                    {
                      addressId: null,
                      deliveryChannels: [{ id: 'pickup-in-point' }, { id: 'delivery' }],
                      itemId: '1',
                      itemIndex: 0,
                      selectedDeliveryChannel: null,
                      selectedSla: null,
                      shipsTo: ['BRA'],
                      slas: [],
                    },
                  ],
                  pickupPoints: [],
                  selectedAddresses: [],
                },
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [{ id: 'Items', name: 'Total dos Itens', value: 15000 }],
                userProfileId: null,
                userType: null,
                value: 15000,
              },
            },
          },
          description: '',
          headers: {},
        },
      },
      security: [],
      summary: 'Get cart information by ID',
      tags: ['Shopping cart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientPreferencesData',
    describeRoute({
      deprecated: false,
      description:
        'Use this request to include client preferences information to a given shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
      operationId: 'AddClientPreferences',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'PT', optinNewsLetter: false },
                clientProfileData: null,
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: null,
                items: [],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: 'a7e4702410864239959f9bdcf77e3fba',
                paymentData: {
                  availableAccounts: [],
                  availableTokens: [],
                  giftCardMessages: [],
                  giftCards: [],
                  installmentOptions: [],
                  paymentSystems: [],
                  payments: [],
                  updateStatus: 'updated',
                },
                ratesAndBenefitsData: null,
                salesChannel: '1',
                selectableGifts: [],
                sellers: [],
                shippingData: null,
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [],
                userProfileId: null,
                userType: null,
                value: 0,
              },
              schema: {},
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Add client preferences',
      tags: ['Cart attachments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderFormId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/clientProfileData',
    describeRoute({
      deprecated: false,
      description:
        "Use this request to include client profile information to a given shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.\r\n\r\n>⚠️ The authentication of this endpoint can change depending on the customer context. If you are modifying information from a customer with a complete profile on the store, the response will return the customer's data masked. You can only access the customer data with an authenticated request.",
      operationId: 'AddClientProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: {
                  corporateDocument: null,
                  corporateName: null,
                  corporatePhone: null,
                  customerClass: null,
                  document: '44444444444',
                  documentType: 'cpf',
                  email: 'clark.kent@examplemail.com',
                  firstName: 'Clark',
                  isCorporate: false,
                  lastName: 'Kent',
                  phone: '+5511123456789',
                  profileCompleteOnLoading: false,
                  profileErrorOnLoading: false,
                  stateInscription: null,
                  tradeName: null,
                },
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: null,
                items: [],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: '9ceee0fde6db489fbc809a0e2ab13a86',
                paymentData: {
                  availableAccounts: [],
                  availableTokens: [],
                  giftCardMessages: [],
                  giftCards: [],
                  installmentOptions: [],
                  paymentSystems: [],
                  payments: [],
                  updateStatus: 'updated',
                },
                ratesAndBenefitsData: null,
                salesChannel: '1',
                selectableGifts: [],
                sellers: [],
                shippingData: null,
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [],
                userProfileId: null,
                userType: null,
                value: 0,
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [],
      summary: 'Add client profile',
      tags: ['Cart attachments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderFormId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/marketingData',
    describeRoute({
      deprecated: false,
      description:
        'Use this request to include marketing information to a given shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
      operationId: 'AddMarketingData',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: null,
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: null,
                items: [],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: {
                  coupon: 'free-shipping',
                  marketingTags: ['tag1', 'tag2'],
                  utmCampaign: 'Black friday',
                  utmMedium: 'CPC',
                  utmSource: 'app',
                  utmiCampaign: null,
                  utmiPart: null,
                  utmipage: null,
                },
                messages: [],
                openTextField: null,
                orderFormId: '7c5b47971fad41b89102c7ab7bb8b08b',
                paymentData: {
                  availableAccounts: [],
                  availableTokens: [],
                  giftCardMessages: [],
                  giftCards: [],
                  installmentOptions: [],
                  paymentSystems: [],
                  payments: [],
                  updateStatus: 'updated',
                },
                ratesAndBenefitsData: null,
                salesChannel: '1',
                selectableGifts: [],
                sellers: [],
                shippingData: null,
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [],
                userProfileId: null,
                userType: null,
                value: 0,
              },
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Add marketing data',
      tags: ['Cart attachments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderFormId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          coupon: Type.Optional(
            Type.String({
              description:
                'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              default: 'free-shipping',
            }),
          ),
          marketingTags: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Marketing tags.',
              default: ['tag1', 'tag2'],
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
            Type.String({ description: 'utmi_page (internal utm)', default: 'utmi_page-example' }),
          ),
          utmiPart: Type.Optional(
            Type.String({ description: 'utmi_part (internal utm)', default: 'utmi_part-exmaple' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/merchantContextData',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint is used for the merchant to add to the cart any relevant information that is related to the context of a specific order.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
      operationId: 'AddMerchantContextData',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { salesAssociateData: { salesAssociateId: 'seller123' } },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    salesAssociateId: Type.Optional(
                      Type.String({ description: 'Sales Associate (Seller) identification code.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Add merchant context data',
      tags: ['Cart attachments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderFormId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/paymentData',
    describeRoute({
      deprecated: false,
      description:
        'Use this request to include payment information to a given shopping cart. The payment information attachment in the shopping cart does not determine the final order payment method in itself. However, it allows tha platform to update any relevant information that may be impacted by the payment method.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
      operationId: 'AddPaymentData',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: null,
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: {
                  items: [
                    {
                      assemblyOptions: [],
                      detailUrl: '/chopp-claro-30l/p',
                      ean: null,
                      id: '2',
                      imageUrl:
                        'http://myshop.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                      name: 'Chopp Claro 30L',
                      productId: '2',
                      refId: 'CBC30L',
                      seller: '1',
                      skuName: 'Chopp Claro 30L',
                    },
                  ],
                },
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000000',
                      brandName: 'Beershow',
                      dimension: null,
                      offeringInfo: null,
                      offeringType: null,
                      offeringTypeId: null,
                    },
                    assemblies: [],
                    attachmentOfferings: [],
                    attachments: [],
                    availability: 'available',
                    bundleItems: [],
                    components: [],
                    detailUrl: '/chopp-claro-30l/p',
                    ean: null,
                    id: '2',
                    imageUrl:
                      'http://myshop.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                    isGift: false,
                    listPrice: 49900,
                    manualPrice: null,
                    manualPriceAppliedBy: null,
                    manufacturerCode: null,
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Chopp Claro 30L',
                    offerings: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 32890,
                    priceDefinition: {
                      calculatedSellingPrice: 32890,
                      sellingPrices: [{ quantity: 2, value: 32890 }],
                      total: 65780,
                    },
                    priceTags: [],
                    priceValidUntil: '2022-07-28T22:25:25Z',
                    productCategories: { '1': 'Bebidas' },
                    productCategoryIds: '/1/',
                    productId: '2',
                    productRefId: '',
                    quantity: 2,
                    refId: 'CBC30L',
                    rewardValue: 0,
                    seller: '1',
                    sellerChain: ['1'],
                    sellingPrice: 32890,
                    skuName: 'Chopp Claro 30L',
                    tax: 0,
                    uniqueId: '3CBFA140CE8F4E208062FC15CE9ED8D3',
                    unitMultiplier: 1,
                  },
                ],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: '29154e27383145cc8ce1f7a1df0d99c4',
                paymentData: {
                  availableAccounts: [],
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
                              id: 'MYSHOP',
                              interestRate: 0,
                              total: 65780,
                              value: 65780,
                            },
                          ],
                          total: 65780,
                          value: 65780,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '2',
                      value: 65780,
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
                              id: 'MYSHOP',
                              interestRate: 0,
                              total: 65780,
                              value: 65780,
                            },
                          ],
                          total: 65780,
                          value: 65780,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '4',
                      value: 65780,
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
                              id: 'MYSHOP',
                              interestRate: 0,
                              total: 65780,
                              value: 65780,
                            },
                          ],
                          total: 65780,
                          value: 65780,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '6',
                      value: 65780,
                    },
                  ],
                  paymentSystems: [
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2021-08-04T22:19:04.9948627Z',
                      groupName: 'creditCardPaymentGroup',
                      id: 2,
                      isCustom: false,
                      name: 'Visa',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '2',
                      template: 'creditCardPaymentGroup-template',
                      validator: {
                        cardCodeMask: '999',
                        cardCodeRegex: '^[0-9]{3}$',
                        mask: '9999 9999 9999 9999',
                        regex: '^4[0-9]{15}$',
                        useBillingAddress: true,
                        useCardHolderName: true,
                        useCvv: true,
                        useExpirationDate: true,
                        weights: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2],
                      },
                    },
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2021-08-04T22:19:04.9948627Z',
                      groupName: 'creditCardPaymentGroup',
                      id: 4,
                      isCustom: false,
                      name: 'Mastercard',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '4',
                      template: 'creditCardPaymentGroup-template',
                      validator: {
                        cardCodeMask: '999',
                        cardCodeRegex: '^[0-9]{3}$',
                        mask: '9999 9999 9999 9999',
                        regex:
                          '^((5(([1-2]|[4-5])[0-9]{8}|0((1|6)([0-9]{7}))|3(0(4((0|[2-9])[0-9]{5})|([0-3]|[5-9])[0-9]{6})|[1-9][0-9]{7})))|((508116)\\d{4,10})|((502121)\\d{4,10})|((589916)\\d{4,10})|(2[0-9]{15})|(67[0-9]{14})|(506387)\\d{4,10})',
                        useBillingAddress: true,
                        useCardHolderName: true,
                        useCvv: true,
                        useExpirationDate: true,
                        weights: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2],
                      },
                    },
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2021-08-04T22:19:04.9948627Z',
                      groupName: 'bankInvoicePaymentGroup',
                      id: 6,
                      isCustom: false,
                      name: 'Boleto Bancário',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '6',
                      template: 'bankInvoicePaymentGroup-template',
                      validator: {
                        cardCodeMask: null,
                        cardCodeRegex: null,
                        mask: null,
                        regex: null,
                        useBillingAddress: false,
                        useCardHolderName: false,
                        useCvv: false,
                        useExpirationDate: false,
                        weights: null,
                      },
                    },
                  ],
                  payments: [
                    {
                      accountId: null,
                      bin: null,
                      installments: 1,
                      merchantSellerPayments: [
                        {
                          id: 'MYSHOP',
                          installmentValue: 65780,
                          installments: 1,
                          interestRate: 0,
                          referenceValue: 65780,
                          value: 65780,
                        },
                      ],
                      paymentSystem: '6',
                      referenceValue: 65780,
                      tokenId: null,
                      value: 65780,
                    },
                  ],
                  updateStatus: 'updated',
                },
                ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                salesChannel: '1',
                selectableGifts: [],
                sellers: [{ id: '1', logo: '', name: 'My Seller' }],
                shippingData: {
                  address: null,
                  availableAddresses: [],
                  logisticsInfo: [
                    {
                      addressId: null,
                      deliveryChannels: [{ id: 'delivery' }, { id: 'pickup-in-point' }],
                      itemId: '2',
                      itemIndex: 0,
                      selectedDeliveryChannel: null,
                      selectedSla: null,
                      shipsTo: ['BRA', 'COL', 'USA'],
                      slas: [],
                    },
                  ],
                  pickupPoints: [],
                  selectedAddresses: [],
                },
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [{ id: 'Items', name: 'Total dos Itens', value: 65780 }],
                userProfileId: null,
                userType: null,
                value: 65780,
              },
            },
          },
          description: '',
          headers: {},
        },
      },
      security: [],
      summary: 'Add payment data',
      tags: ['Cart attachments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderFormId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                    description:
                      'Reference value used to calculate total order value with interest.',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/attachments/shippingData',
    describeRoute({
      deprecated: false,
      description:
        "Use this request to include shipping information and/or selected delivery option to a given shopping cart.\r\n\r\nTo add shipping addresses send the `selectedAddresses` array. For delivery option use the `logisticsInfo` array.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.\r\n\r\n>⚠️ The authentication of this endpoint can change depending on the customer context. If you are modifying information from a customer with a complete profile on the store, the response will return the customer's data masked. You can only access the customer data with an authenticated request.",
      operationId: 'AddShippingAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: null,
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: null,
                items: [],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: '2f586e50342a4f87b7e0654c56299e88',
                paymentData: {
                  availableAccounts: [],
                  availableTokens: [],
                  giftCardMessages: [],
                  giftCards: [],
                  installmentOptions: [],
                  paymentSystems: [],
                  payments: [],
                  updateStatus: 'updated',
                },
                ratesAndBenefitsData: null,
                salesChannel: '1',
                selectableGifts: [],
                sellers: [],
                shippingData: {
                  address: {
                    addressId: 'c3701fc4c61b4d1b91f67e81415db44d',
                    addressType: 'residential',
                    city: 'Rio de Janeiro',
                    complement: null,
                    country: 'BRA',
                    geoCoordinates: [],
                    isDisposable: true,
                    neighborhood: 'My neighborhood',
                    number: '1091',
                    postalCode: '12345000',
                    receiverName: 'Clark Kent',
                    reference: null,
                    state: 'ST',
                    street: 'My street',
                  },
                  availableAddresses: [
                    {
                      addressId: 'ae3173b32bf64663a81fc42b057be211',
                      addressType: 'residential',
                      city: 'Brasília',
                      complement: null,
                      country: 'BRA',
                      geoCoordinates: [-47.92592239379883, -15.832707405090332],
                      isDisposable: true,
                      neighborhood: 'Asa Sul',
                      number: '101',
                      postalCode: '70386060',
                      receiverName: 'Clark Kent',
                      reference: null,
                      state: 'DF',
                      street: 'Quadra SQS 116 Bloco F',
                    },
                    {
                      addressId: '449dcbe11c5844098fb4545a49cf6e07',
                      addressType: 'residential',
                      city: 'Brasília',
                      complement: null,
                      country: 'BRA',
                      geoCoordinates: [],
                      isDisposable: true,
                      neighborhood: 'Asa sul',
                      number: '101',
                      postalCode: '00076555',
                      receiverName: 'Clark Kent',
                      reference: null,
                      state: 'DF',
                      street: 'My street',
                    },
                    {
                      addressId: 'c3701fc4c61b4d1b91f67e81415db44d',
                      addressType: 'residential',
                      city: 'Rio de Janeiro',
                      complement: null,
                      country: 'BRA',
                      geoCoordinates: [],
                      isDisposable: true,
                      neighborhood: 'My neighborhood',
                      number: '1091',
                      postalCode: '12345000',
                      receiverName: 'Clark Kent',
                      reference: null,
                      state: 'ST',
                      street: 'My street',
                    },
                  ],
                  logisticsInfo: [
                    {
                      addressId: 'f239ad30f8c948a382543ab2c739b967',
                      deliveryChannels: [{ id: 'pickup-in-point' }, { id: 'delivery' }],
                      itemId: '2',
                      itemIndex: 0,
                      selectedDeliveryChannel: null,
                      selectedSla: null,
                      shipsTo: ['BRA', 'COL', 'USA'],
                      slas: [
                        {
                          availableDeliveryWindows: [],
                          deliveryChannel: 'pickup-in-point',
                          deliveryIds: [
                            {
                              courierId: '1ee17c2',
                              courierName: 'Retira em Loja',
                              dockId: '1',
                              kitItemDetails: [],
                              quantity: 2,
                              warehouseId: '1_1',
                            },
                          ],
                          deliveryWindow: null,
                          id: 'Retirada (VTEXSP)',
                          listPrice: 250,
                          lockTTL: null,
                          name: 'Retirada (VTEXSP)',
                          pickupDistance: 15.848081588745117,
                          pickupPointId: '1_VTEXSP',
                          pickupStoreInfo: {
                            additionalInfo: '',
                            address: {
                              addressId: 'VTEXSP',
                              addressType: 'pickup',
                              city: 'São Paulo',
                              complement: '',
                              country: 'BRA',
                              geoCoordinates: [-47.924747467041016, -15.832582473754883],
                              isDisposable: true,
                              neighborhood: 'Itaim Bibi',
                              number: '4440',
                              postalCode: '04538-132',
                              receiverName: null,
                              reference: null,
                              state: 'SP',
                              street: 'Avenida Brigadeiro Faria Lima',
                            },
                            dockId: '1',
                            friendlyName: 'VTEX SP',
                            isPickupStore: true,
                          },
                          polygonName: null,
                          price: 250,
                          shippingEstimate: '3bd',
                          shippingEstimateDate: null,
                          tax: 0,
                          transitTime: '3bd',
                        },
                      ],
                    },
                  ],
                  pickupPoints: [],
                  selectedAddresses: [
                    {
                      addressId: 'c3701fc4c61b4d1b91f67e81415db44d',
                      addressType: 'residential',
                      city: 'Rio de Janeiro',
                      complement: null,
                      country: 'BRA',
                      geoCoordinates: [],
                      isDisposable: true,
                      neighborhood: 'My neighborhood',
                      number: '1091',
                      postalCode: '12345000',
                      receiverName: 'Clark Kent',
                      reference: null,
                      state: 'ST',
                      street: 'My street',
                    },
                  ],
                },
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [],
                userProfileId: null,
                userType: null,
                value: 0,
              },
            },
          },
          description: '',
          headers: {},
        },
      },
      security: [],
      summary: 'Add shipping address and select delivery option',
      tags: ['Cart attachments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderFormId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/coupons',
    describeRoute({
      deprecated: false,
      description: 'Use this request to add coupons to a given shopping cart.',
      operationId: 'AddCoupons',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allowManualPrice: false,
                    availableAccounts: [],
                    availableAddresses: [
                      {
                        addressId: '666c2e830bd9474ab6f6cc53fb6dd2d2',
                        addressType: 'residential',
                        city: 'Brasília',
                        complement: '15º andar',
                        country: 'BRA',
                        geoCoordinates: [-47.924747467041016, -15.832582473754883],
                        isDisposable: true,
                        neighborhood: 'Copacabana',
                        number: '123',
                        postalCode: '70386000',
                        receiverName: 'Clark Kent',
                        reference: null,
                        state: 'DF',
                        street: 'Rua da minha casa',
                      },
                    ],
                    canEditData: true,
                    clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: false },
                    clientProfileData: {
                      corporateDocument: null,
                      corporateName: null,
                      corporatePhone: null,
                      customerClass: null,
                      document: '12345678900',
                      documentType: 'cpf',
                      email: 'clark.kent@example.com',
                      firstName: 'Clark',
                      isCorporate: false,
                      lastName: 'Kent',
                      phone: '+5521998765432',
                      profileCompleteOnLoading: false,
                      profileErrorOnLoading: null,
                      stateInscription: null,
                      tradeName: null,
                    },
                    commercialConditionData: null,
                    customData: null,
                    giftRegistryData: null,
                    hooksData: null,
                    ignoreProfileData: false,
                    invoiceData: null,
                    isCheckedIn: false,
                    itemMetadata: {
                      items: [
                        {
                          assemblyOptions: [],
                          detailUrl: '/chopp-brahma-claro-30l/p',
                          ean: null,
                          id: '2',
                          imageUrl:
                            'http://mystore.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                          name: 'Chopp Brahma Claro 30L',
                          productId: '2',
                          refId: 'CBC30L',
                          seller: '1',
                          skuName: 'Chopp Brahma Claro 30L',
                        },
                      ],
                    },
                    items: [
                      {
                        additionalInfo: {
                          brandId: '2000000',
                          brandName: 'Brahma',
                          dimension: null,
                          offeringInfo: null,
                          offeringType: null,
                          offeringTypeId: null,
                        },
                        assemblies: [],
                        attachmentOfferings: [],
                        attachments: [],
                        availability: 'available',
                        bundleItems: [],
                        components: [],
                        detailUrl: '/chopp-brahma-claro-30l/p',
                        ean: null,
                        id: '2',
                        imageUrl:
                          'http://mystore.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                        isGift: false,
                        listPrice: 49900,
                        manualPrice: null,
                        manualPriceAppliedBy: null,
                        manufacturerCode: null,
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Chopp Brahma Claro 30L',
                        offerings: [],
                        parentAssemblyBinding: null,
                        parentItemIndex: null,
                        preSaleDate: null,
                        price: 32890,
                        priceDefinition: {
                          calculatedSellingPrice: 32890,
                          sellingPrices: [{ quantity: 1, value: 32890 }],
                          total: 32890,
                        },
                        priceTags: [],
                        priceValidUntil: '2022-07-13T18:30:46Z',
                        productCategories: { '1': 'Bebidas' },
                        productCategoryIds: '/1/',
                        productId: '2',
                        productRefId: '',
                        quantity: 1,
                        refId: 'CBC30L',
                        rewardValue: 0,
                        seller: '1',
                        sellerChain: ['1'],
                        sellingPrice: 32890,
                        skuName: 'Chopp Brahma Claro 30L',
                        tax: 0,
                        uniqueId: '9D6E447B3FF64CEDA33B17C01379C119',
                        unitMultiplier: 1,
                      },
                    ],
                    itemsOrdination: { ascending: true, criteria: 'NAME' },
                    loggedIn: false,
                    marketingData: {
                      coupon: 'freeshipping',
                      marketingTags: [],
                      utmCampaign: null,
                      utmMedium: null,
                      utmSource: null,
                      utmiCampaign: null,
                      utmiPart: null,
                      utmipage: null,
                    },
                    messages: [],
                    openTextField: null,
                    orderFormId: 'ede846222cd44046ba6c638442c3505a',
                    paymentData: {
                      giftCards: [],
                      transactions: [
                        {
                          isActive: true,
                          merchantName: 'MYSTORE',
                          payments: [],
                          sharedTransaction: false,
                          transactionId: '296D6D245C17437E823EB77E403FC88D',
                        },
                      ],
                    },
                    profileProvider: 'VTEX',
                    ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                    salesChannel: '1',
                    selectableGifts: [],
                    sellers: [{ id: '1', logo: '', name: 'lojadobreno' }],
                    shippingData: {
                      address: {
                        addressId: 'teste',
                        addressType: 'residential',
                        city: 'Brasília',
                        complement: '15º andar',
                        country: 'BRA',
                        geoCoordinates: [-47.924747467041016, -15.832582473754883],
                        isDisposable: true,
                        neighborhood: 'Copacabana',
                        number: '123',
                        postalCode: '70386000',
                        receiverName: 'Clark Kent',
                        reference: null,
                        state: 'DF',
                        street: 'Rua da minha casa',
                      },
                      availableAddresses: [
                        {
                          addressId: 'teste',
                          addressType: 'residential',
                          city: 'Rio de Janeiro',
                          complement: '15º andar',
                          country: 'BRA',
                          geoCoordinates: [-47.924747467041016, -15.832582473754883],
                          isDisposable: true,
                          neighborhood: 'Copacabana',
                          number: '123',
                          postalCode: '12345000',
                          receiverName: 'Clark Kent',
                          reference: null,
                          state: 'RJ',
                          street: 'Rua da minha casa',
                        },
                      ],
                      logisticsInfo: [
                        {
                          addressId: 'teste',
                          deliveryChannels: [{ id: 'delivery' }, { id: 'pickup-in-point' }],
                          itemId: '2',
                          itemIndex: 0,
                          selectedDeliveryChannel: 'delivery',
                          selectedSla: 'Normal',
                          shipsTo: ['BRA', 'COL', 'USA'],
                          slas: [
                            {
                              availableDeliveryWindows: [],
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
                              deliveryWindow: null,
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
                      pickupPoints: [],
                      selectedAddresses: [
                        {
                          addressId: 'teste',
                          addressType: 'residential',
                          city: 'Rio de Janeiro',
                          complement: '15º andar',
                          country: 'BRA',
                          geoCoordinates: [-47.924747467041016, -15.832582473754883],
                          isDisposable: true,
                          neighborhood: 'Copacabana',
                          number: '123',
                          postalCode: '12345000',
                          receiverName: 'Clark Kent',
                          reference: null,
                          state: 'RJ',
                          street: 'Rua da minha casa',
                        },
                      ],
                    },
                    storeId: null,
                    storePreferencesData: {},
                    subscriptionData: null,
                    totalizers: [{ id: 'Items', name: 'Total Items', value: 32890 }],
                    userProfileId: 'fb542e51-5488-4c34-8d17-ed8fcf597a94',
                    userType: null,
                    value: 34390,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    allowManualPrice: Type.Optional(
                      Type.Boolean({ description: 'Permission to modify item price manually.' }),
                    ),
                    availableAccounts: Type.Optional(
                      Type.Array(Type.String(), { description: 'Available accounts.' }),
                    ),
                    availableAddresses: Type.Optional(
                      Type.Array(
                        Type.Object({
                          addressId: Type.Optional(Type.String({ description: 'Address ID.' })),
                          addressType: Type.Optional(Type.String({ description: 'Address type.' })),
                          city: Type.Optional(Type.String({ description: 'City of the address.' })),
                          complement: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Complement to the address.' }),
                              Type.Null(),
                            ]),
                          ),
                          country: Type.Optional(
                            Type.String({
                              description: 'Country of the address. ISO three-letter code.',
                            }),
                          ),
                          geoCoordinates: Type.Optional(
                            Type.Array(Type.Number(), {
                              description:
                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                            }),
                          ),
                          isDisposable: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether address is disposable.',
                            }),
                          ),
                          neighborhood: Type.Optional(
                            Type.String({ description: 'Neighborhood of the address.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Number of the address.' }),
                          ),
                          receiverName: Type.Optional(
                            Type.String({ description: 'Name of the receiver.' }),
                          ),
                          reference: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Reference that may help in the location of the address.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          state: Type.Optional(
                            Type.String({ description: 'State of the address.' }),
                          ),
                          street: Type.Optional(
                            Type.String({ description: 'Street of the address.' }),
                          ),
                        }),
                        { description: 'Information on each available address.' },
                      ),
                    ),
                    canEditData: Type.Optional(
                      Type.Boolean({ description: 'Data can be edited.' }),
                    ),
                    clientPreferencesData: Type.Optional(
                      Type.Object(
                        {
                          locale: Type.Optional(
                            Type.String({
                              description: "Client's locale. Examples: `pt-BR` and `en-US`.",
                            }),
                          ),
                          optinNewsLetter: Type.Optional(
                            Type.Boolean({
                              description:
                                '`true` if the client opted to receive newsletter from the store.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Object containing preferences from the client who placed the order.',
                        },
                      ),
                    ),
                    clientProfileData: Type.Optional(
                      Type.Object(
                        {
                          corporateDocument: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Corporate document, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          corporateName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Company name, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          corporatePhone: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Corporate phone number, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          customerClass: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Customer class.' }),
                              Type.Null(),
                            ]),
                          ),
                          document: Type.Optional(
                            Type.String({ description: 'Document informed by the customer.' }),
                          ),
                          documentType: Type.Optional(
                            Type.String({
                              description: 'Type of the document informed by the customer.',
                            }),
                          ),
                          email: Type.Optional(Type.String({ description: 'Email address.' })),
                          firstName: Type.Optional(Type.String({ description: 'First name.' })),
                          isCorporate: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether the customer is a legal entity.',
                            }),
                          ),
                          lastName: Type.Optional(Type.String({ description: 'Last name.' })),
                          phone: Type.Optional(Type.String({ description: 'Phone number.' })),
                          profileCompleteOnLoading: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether profile is complete on loading.',
                            }),
                          ),
                          profileErrorOnLoading: Type.Optional(
                            Type.Union([
                              Type.Boolean({
                                description: 'Indicates whether profile presents error on loading.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          stateInscription: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'State inscription, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          tradeName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Trade name, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        { description: "Customer's profile information." },
                      ),
                    ),
                    commercialConditionData: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          { description: 'Object containing commercial condition information.' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    customData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Customer additional information.' }),
                        Type.Null(),
                      ]),
                    ),
                    giftRegistryData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Gift registry list information.' }),
                        Type.Null(),
                      ]),
                    ),
                    hooksData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Hooks information.' }),
                        Type.Null(),
                      ]),
                    ),
                    ignoreProfileData: Type.Optional(
                      Type.Boolean({ description: 'Ignore customer profile data.' }),
                    ),
                    invoiceData: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              "Object containing information pertinent to the order's invoice.",
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    isCheckedIn: Type.Optional(
                      Type.Boolean({ description: 'Indicates whether order is checked in.' }),
                    ),
                    itemMetadata: Type.Optional(
                      Type.Object(
                        {
                          items: Type.Optional(
                            Type.Array(
                              Type.Object({
                                detailUrl: Type.Optional(
                                  Type.String({ description: 'Detail URL.' }),
                                ),
                                ean: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'European Article Number.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                id: Type.Optional(Type.String({ description: 'Item ID.' })),
                                imageUrl: Type.Optional(Type.String({ description: 'Image URL.' })),
                                name: Type.Optional(Type.String({ description: 'Product name.' })),
                                productId: Type.Optional(
                                  Type.String({ description: 'Product ID.' }),
                                ),
                                refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                                seller: Type.Optional(Type.String({ description: 'Seller.' })),
                                skuName: Type.Optional(Type.String({ description: 'SKU name.' })),
                              }),
                              {
                                description:
                                  'List of objects containing metadata on each item in the order.',
                              },
                            ),
                          ),
                        },
                        { description: 'Item metadata.' },
                      ),
                    ),
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          additionalInfo: Type.Optional(
                            Type.Object(
                              {
                                brandId: Type.Optional(Type.String({ description: 'Brand ID.' })),
                                brandName: Type.Optional(
                                  Type.String({ description: 'Brand name.' }),
                                ),
                                dimension: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Dimension.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringInfo: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering information.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringType: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering type.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringTypeId: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering type ID.' }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'Additional information.' },
                            ),
                          ),
                          attachments: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array containing information on attachments.',
                            }),
                          ),
                          availability: Type.Optional(Type.String({ description: 'Availability' })),
                          bundleItems: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.Integer({ description: 'Service identifier.' }),
                                ),
                                name: Type.Optional(Type.String({ description: 'Service name.' })),
                                price: Type.Optional(
                                  Type.Integer({ description: 'Service price in cents.' }),
                                ),
                                type: Type.Optional(Type.String({ description: 'Service type.' })),
                              }),
                              {
                                description:
                                  'Information on services sold along with the SKU. Example: a gift package.',
                              },
                            ),
                          ),
                          detailUrl: Type.Optional(Type.String({ description: 'Detail URL.' })),
                          ean: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'European Article Number.' }),
                              Type.Null(),
                            ]),
                          ),
                          id: Type.Optional(Type.String({ description: 'ID of the item.' })),
                          imageUrl: Type.Optional(Type.String({ description: 'Image URL.' })),
                          isGift: Type.Optional(
                            Type.Boolean({ description: 'Indicates whether item is a gift.' }),
                          ),
                          listPrice: Type.Optional(
                            Type.Integer({ description: 'List price in cents.' }),
                          ),
                          manualPrice: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'Manual price in cents.' }),
                              Type.Null(),
                            ]),
                          ),
                          manualPriceAppliedBy: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'User that applied the manual price, if that is the case.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          manufacturerCode: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Manufacturer code.' }),
                              Type.Null(),
                            ]),
                          ),
                          measurementUnit: Type.Optional(
                            Type.String({ description: 'Measurement unit' }),
                          ),
                          modalType: Type.Optional(
                            Type.Union([Type.String({ description: 'Modal type.' }), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String({ description: 'Product name.' })),
                          parentAssemblyBinding: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Parent assembly binding.' }),
                              Type.Null(),
                            ]),
                          ),
                          parentItemIndex: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'Parent item index.' }),
                              Type.Null(),
                            ]),
                          ),
                          preSaleDate: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Presale date.' }),
                              Type.Null(),
                            ]),
                          ),
                          price: Type.Optional(Type.Integer({ description: 'Price in cents.' })),
                          priceDefinition: Type.Optional(
                            Type.Object(
                              {
                                calculatedSellingPrice: Type.Optional(
                                  Type.Integer({
                                    description:
                                      "Item's calculated unitary selling price in cents.",
                                  }),
                                ),
                                sellingPrices: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Rounding quantity, meaning how many items are rounded to this value.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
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
                                total: Type.Optional(
                                  Type.Integer({
                                    description: 'Total value for all units of the item in cents.',
                                  }),
                                ),
                              },
                              {
                                description: 'Price information for all units of a specific item.',
                              },
                            ),
                          ),
                          priceTags: Type.Optional(
                            Type.Array(
                              Type.Object({
                                identifier: Type.Optional(
                                  Type.String({ description: 'Price tag identifier.' }),
                                ),
                                isPercentual: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicates whether price tag value is applied through a percentage.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Price tag name.' }),
                                ),
                                rawValue: Type.Optional(
                                  Type.Integer({ description: 'Price tag raw value.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({ description: 'Price tag value.' }),
                                ),
                              }),
                              {
                                description:
                                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              },
                            ),
                          ),
                          priceValidUntil: Type.Optional(
                            Type.String({ description: 'Price expiration date and time.' }),
                          ),
                          productCategories: Type.Optional(
                            Type.Object(
                              {
                                '{ID}': Type.Optional(
                                  Type.String({
                                    description:
                                      'Product category corresponding to the ID in the field key.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Object, where each field is an ID from `productCategoryIds`.',
                              },
                            ),
                          ),
                          productCategoryIds: Type.Optional(
                            Type.String({ description: 'Product category IDs.' }),
                          ),
                          productId: Type.Optional(Type.String({ description: 'Product ID.' })),
                          productRefId: Type.Optional(
                            Type.String({ description: 'Product Ref ID.' }),
                          ),
                          quantity: Type.Optional(Type.Integer({ description: 'Quantity.' })),
                          refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                          rewardValue: Type.Optional(
                            Type.Integer({ description: 'Reward value in cents.' }),
                          ),
                          seller: Type.Optional(Type.String({ description: 'Seller.' })),
                          sellerChain: Type.Optional(
                            Type.Array(Type.String({ description: 'Seller.' }), {
                              description:
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                            }),
                          ),
                          sellingPrice: Type.Optional(
                            Type.Integer({
                              description:
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                            }),
                          ),
                          skuName: Type.Optional(Type.String({ description: 'SKU name.' })),
                          tax: Type.Optional(Type.Integer({ description: 'Tax value in cents.' })),
                          uniqueId: Type.Optional(Type.String({ description: 'Unique ID.' })),
                          unitMultiplier: Type.Optional(
                            Type.Integer({ description: 'Unit multiplier' }),
                          ),
                        }),
                        { description: 'Information on each item in the order.' },
                      ),
                    ),
                    itemsOrdination: Type.Optional(
                      Type.Object(
                        {
                          ascending: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether the ordering is ascending.',
                            }),
                          ),
                          criteria: Type.Optional(
                            Type.String({
                              description: 'Criteria adopted to order the items in the list.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Object containing information about the ordering of items within the orderForm.',
                        },
                      ),
                    ),
                    loggedIn: Type.Optional(
                      Type.Boolean({
                        description: 'Indicates whether the user is logged into the store.',
                      }),
                    ),
                    marketingData: Type.Optional(
                      Type.Object(
                        {
                          coupon: Type.Optional(
                            Type.String({
                              description:
                                'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                              default: 'free-shipping',
                            }),
                          ),
                          utmCampaign: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'UTM campaign.',
                                default: 'Black friday',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          utmMedium: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'UTM medium.', default: 'CPC' }),
                              Type.Null(),
                            ]),
                          ),
                          utmSource: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'UTM source.', default: 'Facebook' }),
                              Type.Null(),
                            ]),
                          ),
                          utmiCampaign: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_campaign (internal utm).',
                                default: 'utmi_campaign-exmaple',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          utmiPage: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_page (internal utm).',
                                default: 'utmi_page-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          utmiPart: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_part (internal utm).',
                                default: 'utmi_part-exmaple',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Object containIng promotion data such as coupon tracking information and internal or external UTMs.',
                        },
                      ),
                    ),
                    messages: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array containing an object for each message generated by our servers while processing the request.',
                      }),
                    ),
                    openTextField: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
                          default: 'open-text-example',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    orderFormId: Type.Optional(
                      Type.String({
                        description: 'ID of the orderForm corresponding to a specific cart.',
                      }),
                    ),
                    paymentData: Type.Optional(
                      Type.Object(
                        {
                          giftCards: Type.Optional(
                            Type.Array(
                              Type.Object({
                                balance: Type.Optional(
                                  Type.Integer({ description: 'Gift card balance in cents.' }),
                                ),
                                id: Type.Optional(Type.String({ description: 'Gift card ID.' })),
                                inUse: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether gift card is in use.',
                                  }),
                                ),
                                isSpecialCard: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether gift card is special.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Gift card name.' }),
                                ),
                                redemptionCode: Type.Optional(
                                  Type.String({ description: 'Gift card redemption code.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({ description: 'Gift card value in cents.' }),
                                ),
                              }),
                              { description: 'Gift card information, if it applies to the order.' },
                            ),
                          ),
                          transactions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                isActive: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether transaction is active.',
                                  }),
                                ),
                                merchantName: Type.Optional(
                                  Type.String({ description: 'Merchant name.' }),
                                ),
                                payments: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      accountId: Type.Optional(
                                        Type.String({ description: 'Account ID.' }),
                                      ),
                                      bin: Type.Optional(Type.String({ description: 'Bin.' })),
                                      installments: Type.Optional(
                                        Type.Integer({ description: 'Number of installments.' }),
                                      ),
                                      paymentSystem: Type.Optional(
                                        Type.String({ description: 'Payment system.' }),
                                      ),
                                      referenceValue: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Value including interest, in case it applies. Displayed in cents.',
                                        }),
                                      ),
                                    }),
                                    { description: 'Information on each payment.' },
                                  ),
                                ),
                                sharedTransaction: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whather transaction is shared.',
                                  }),
                                ),
                                transactionId: Type.Optional(
                                  Type.String({ description: 'Transaction ID.' }),
                                ),
                              }),
                              {
                                description:
                                  'Information on each transaction pertinent to the order.',
                              },
                            ),
                          ),
                        },
                        { description: "Information on the order's payment." },
                      ),
                    ),
                    profileProvider: Type.Optional(
                      Type.String({ description: 'Profile provider.' }),
                    ),
                    ratesAndBenefitsData: Type.Optional(
                      Type.Object(
                        {
                          rateAndBenefitsIdentifiers: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List with rates and benefits identifiers.',
                            }),
                          ),
                          teaser: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List with rates and benefits teasers.',
                            }),
                          ),
                        },
                        {
                          description: 'Information on rates and benefits that apply to the order.',
                        },
                      ),
                    ),
                    salesChannel: Type.Optional(
                      Type.String({
                        description:
                          'Attribute created by the seller, in their VTEX store configuration.',
                      }),
                    ),
                    selectableGifts: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Array containing the data of the item selected as a gift.',
                      }),
                    ),
                    sellers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'Seller ID.' })),
                          logo: Type.Optional(
                            Type.Union([Type.String({ description: 'Seller logo.' }), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String({ description: 'Seller name.' })),
                        }),
                        { description: 'Information on each seller.' },
                      ),
                    ),
                    shippingData: Type.Optional(
                      Type.Object(
                        {
                          address: Type.Optional(
                            Type.Object(
                              {
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement to the shipping address, in case it applies.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.Number(), {
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
                                ),
                              },
                              { description: 'Address information.' },
                            ),
                          ),
                          availableAddresses: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.String({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.Number(), {
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
                                ),
                              }),
                              {
                                description:
                                  'Array with information on the available addresses for the order.',
                              },
                            ),
                          ),
                          logisticsInfo: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                deliveryChannels: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      id: Type.Optional(
                                        Type.String({ description: 'Delivery channel ID.' }),
                                      ),
                                    }),
                                    { description: 'List of available delivery channels.' },
                                  ),
                                ),
                                itemId: Type.Optional(Type.String({ description: 'Item ID.' })),
                                itemIndex: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Index corresponding to the position of the object in the `items` array.',
                                  }),
                                ),
                                selectedDeliveryChannel: Type.Optional(
                                  Type.String({
                                    description: 'Delivery channel selected by the customer.',
                                  }),
                                ),
                                selectedSla: Type.Optional(
                                  Type.String({ description: 'SLA selected by the customer.' }),
                                ),
                                shipsTo: Type.Optional(
                                  Type.Array(
                                    Type.String({ description: 'Three letter country code.' }),
                                    {
                                      description:
                                        'List of countries that the item may be shipped to.',
                                    },
                                  ),
                                ),
                                slas: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      deliveryChannel: Type.Optional(
                                        Type.String({ description: 'Delivery channel.' }),
                                      ),
                                      deliveryIds: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            courierId: Type.Optional(
                                              Type.String({ description: 'Courier ID.' }),
                                            ),
                                            courierName: Type.Optional(
                                              Type.String({ description: 'Courier name.' }),
                                            ),
                                            dockId: Type.Optional(
                                              Type.String({ description: 'Warehouse ID.' }),
                                            ),
                                            quantity: Type.Optional(
                                              Type.Integer({ description: 'Quantity.' }),
                                            ),
                                            warehouseId: Type.Optional(
                                              Type.String({ description: 'Warehouse ID.' }),
                                            ),
                                          }),
                                          { description: 'Information on each delivery ID.' },
                                        ),
                                      ),
                                      id: Type.Optional(Type.String({ description: 'SLA ID.' })),
                                      listPrice: Type.Optional(
                                        Type.Integer({ description: 'List price in cents.' }),
                                      ),
                                      lockTTL: Type.Optional(
                                        Type.String({ description: 'Estimate date of delivery.' }),
                                      ),
                                      name: Type.Optional(
                                        Type.String({ description: 'SLA name.' }),
                                      ),
                                      pickupDistance: Type.Optional(
                                        Type.Integer({ description: 'Pickup point distance.' }),
                                      ),
                                      pickupPointId: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Pickup point ID.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      pickupStoreInfo: Type.Optional(
                                        Type.Object(
                                          {
                                            additionalInfo: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Additional information.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            address: Type.Optional(
                                              Type.Union([
                                                Type.Object(
                                                  {
                                                    addressType: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Type of address. For example, `Residential` or `Pickup`.',
                                                      }),
                                                    ),
                                                    city: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'City of the shipping address.',
                                                      }),
                                                    ),
                                                    complement: Type.Optional(
                                                      Type.Union([
                                                        Type.String({
                                                          description:
                                                            'Complement to the shipping address, in case it applies.',
                                                        }),
                                                        Type.Null(),
                                                      ]),
                                                    ),
                                                    country: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Three letter ISO code of the country of the shipping address.',
                                                      }),
                                                    ),
                                                    geoCoordinates: Type.Optional(
                                                      Type.Array(Type.Number(), {
                                                        description:
                                                          'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                                      }),
                                                    ),
                                                    neighborhood: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Neighborhood of the shipping address.',
                                                      }),
                                                    ),
                                                    number: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Number of the building, house or apartment in the shipping address.',
                                                      }),
                                                    ),
                                                    postalCode: Type.Optional(
                                                      Type.String({ description: 'Postal code.' }),
                                                    ),
                                                    reference: Type.Optional(
                                                      Type.Union([
                                                        Type.String({
                                                          description:
                                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                        }),
                                                        Type.Null(),
                                                      ]),
                                                    ),
                                                    state: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'State of the shipping address.',
                                                      }),
                                                    ),
                                                    street: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Street of the shipping address.',
                                                      }),
                                                    ),
                                                  },
                                                  { description: 'Address information.' },
                                                ),
                                                Type.Null(),
                                              ]),
                                            ),
                                            dockId: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Corresponding dock ID.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            friendlyName: Type.Optional(
                                              Type.Union([
                                                Type.String({ description: 'Friendly name.' }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            isPickupStore: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'Indicates whether it is the pickup store.',
                                              }),
                                            ),
                                          },
                                          { description: 'Information on the pickup store.' },
                                        ),
                                      ),
                                      polygonName: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Polygon name.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      price: Type.Optional(
                                        Type.Integer({ description: 'Price in cents.' }),
                                      ),
                                      shippingEstimate: Type.Optional(
                                        Type.String({
                                          description:
                                            'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                                        }),
                                      ),
                                      shippingEstimateDate: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Shipping estimate date.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      tax: Type.Optional(
                                        Type.Integer({ description: 'Tax in cents.' }),
                                      ),
                                      transitTime: Type.Optional(
                                        Type.String({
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
                          selectedAddresses: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.String({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.Number(), {
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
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
                    storeId: Type.Optional(
                      Type.Union([Type.String({ description: 'ID of the store.' }), Type.Null()]),
                    ),
                    storePreferencesData: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
                        },
                      ),
                    ),
                    subscriptionData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Subscription information.' }),
                        Type.Null(),
                      ]),
                    ),
                    totalizers: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                      }),
                    ),
                    userProfileId: Type.Optional(
                      Type.String({
                        description: 'Unique ID associated with the customer profile.',
                      }),
                    ),
                    userType: Type.Optional(
                      Type.Union([Type.String({ description: 'User type.' }), Type.Null()]),
                    ),
                    value: Type.Optional(
                      Type.Integer({
                        description:
                          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                      }),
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
      security: [],
      summary: 'Add coupons to the cart',
      tags: ['Shopping cart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId',
    describeRoute({
      deprecated: false,
      description:
        'Your account may create `apps`, which contain custom fields, through the [Update orderForm configuration](https://developers.vtex.com/reference/configuration#updateorderformconfiguration) request. The values of these custom fields can then be updated by this request.\n\r\n\rTo do that, you need to inform the ID of the app you created with the configuration API (`appId`).\n\r\n\rIn the body of the request, for each field created in this app (`appFieldName`) you will inform a value (`appFieldValue`).\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.',
      operationId: 'SetMultipleCustomFieldValues',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: null,
                commercialConditionData: null,
                customData: {
                  customApps: [
                    {
                      fields: { testField1: 'testValue1', testField2: 'testValue2' },
                      id: 'abcd',
                      major: 1,
                    },
                  ],
                },
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: {
                  items: [
                    {
                      assemblyOptions: [],
                      detailUrl: '/racao-royal-canin-feline-urinary/p',
                      ean: '123456789',
                      id: '1',
                      imageUrl:
                        'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                      name: 'Ração Royal Canin Feline Urinary 500g',
                      productId: '1',
                      refId: '0001',
                      seller: '1',
                      skuName: 'Ração Royal Canin Feline Urinary 500g',
                    },
                  ],
                },
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000000',
                      brandName: 'Royal Canin',
                      offeringInfo: null,
                      offeringType: null,
                      offeringTypeId: null,
                    },
                    assemblies: [],
                    attachmentOfferings: [],
                    attachments: [],
                    availability: 'available',
                    bundleItems: [],
                    components: [],
                    detailUrl: '/racao-royal-canin-feline-urinary/p',
                    ean: '123456789',
                    id: '1',
                    imageUrl:
                      'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                    isGift: false,
                    listPrice: 30000,
                    manualPrice: 10000,
                    manufacturerCode: null,
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Ração Royal Canin Feline Urinary 500g',
                    offerings: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 15000,
                    priceTags: [
                      {
                        identifier: null,
                        isPercentual: false,
                        name: 'DISCOUNT@MANUALPRICE',
                        rawValue: -50,
                        value: -5000,
                      },
                    ],
                    priceValidUntil: '2021-02-27T14:59:00.8288784Z',
                    productCategories: { '1': 'Alimentação', '10': 'Ração Seca' },
                    productCategoryIds: '/1/10/',
                    productId: '1',
                    productRefId: '',
                    quantity: 1,
                    refId: '0001',
                    rewardValue: 0,
                    seller: '1',
                    sellerChain: ['1'],
                    sellingPrice: 10000,
                    skuName: 'Ração Royal Canin Feline Urinary 500g',
                    tax: 0,
                    uniqueId: 'E0F2B7AF5CD74D668F1E27537206912C',
                    unitMultiplier: 1,
                  },
                ],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: 'ede846222cd44046ba6c638442c3505a',
                paymentData: {
                  availableAccounts: [],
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
                              total: 10000,
                              value: 10000,
                            },
                          ],
                          total: 10000,
                          value: 10000,
                        },
                        {
                          count: 2,
                          hasInterestRate: false,
                          interestRate: 0,
                          sellerMerchantInstallments: [
                            {
                              count: 2,
                              hasInterestRate: false,
                              id: 'LOJADOBRENO',
                              interestRate: 0,
                              total: 10000,
                              value: 5000,
                            },
                          ],
                          total: 10000,
                          value: 5000,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '2',
                      value: 10000,
                    },
                  ],
                  paymentSystems: [
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2020-03-05T16:42:31.7836281Z',
                      groupName: 'creditCardPaymentGroup',
                      id: 2,
                      isCustom: false,
                      name: 'Visa',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '2',
                      template: 'creditCardPaymentGroup-template',
                      validator: {
                        cardCodeMask: '999',
                        cardCodeRegex: '^[0-9]{3}$',
                        mask: '9999 9999 9999 9999',
                        regex: '^4[0-9]{15}$',
                        useBillingAddress: true,
                        useCardHolderName: true,
                        useCvv: true,
                        useExpirationDate: true,
                        weights: [2, 1, 2, 1],
                      },
                    },
                  ],
                  payments: [],
                },
                ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                salesChannel: '1',
                selectableGifts: [],
                sellers: [{ id: '1', logo: '', name: 'lojadobreno' }],
                shippingData: {
                  address: null,
                  availableAddresses: [],
                  logisticsInfo: [
                    {
                      addressId: null,
                      deliveryChannels: [{ id: 'pickup-in-point' }, { id: 'delivery' }],
                      itemId: '1',
                      itemIndex: 0,
                      selectedDeliveryChannel: 'delivery',
                      selectedSla: null,
                      shipsTo: ['BRA'],
                      slas: [],
                    },
                  ],
                  pickupPoints: [],
                  selectedAddresses: [],
                },
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [
                  { id: 'Items', name: 'Total dos Itens', value: 15000 },
                  { id: 'Discounts', name: 'Total dos Descontos', value: -5000 },
                ],
                userProfileId: null,
                userType: null,
                value: 10000,
              },
              schema: {},
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Set multiple custom field values',
      tags: ['Custom data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ orderFormId: Type.String(), appId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Any({ description: 'Here you must add the pairs of Field Name and Field Value.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    describeRoute({
      deprecated: false,
      description:
        'Your account may create `apps`, which contain custom fields, through the [Update orderForm configuration](https://developers.vtex.com/reference#updateorderformconfiguration) request. The value of a specific custom field can then be updated by this request.\n\r\n\rTo do that, you need to inform in the URL the ID of the app you created with the configuration API (`appId`).\n\r\n\rIn the body of the request, you will inform the new value (`appFieldValue`, passed through the body) of the specific field created in this app (identified by the `appFieldName` parameter, passed through the URL).\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.',
      operationId: 'SetSingleCustomFieldValue',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: null,
                commercialConditionData: null,
                customData: {
                  customApps: [
                    {
                      fields: { testField1: 'Hello World', testField2: 'testValue2' },
                      id: 'abcd',
                      major: 1,
                    },
                  ],
                },
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: {
                  items: [
                    {
                      assemblyOptions: [],
                      detailUrl: '/racao-royal-canin-feline-urinary/p',
                      ean: '123456789',
                      id: '1',
                      imageUrl:
                        'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                      name: 'Ração Royal Canin Feline Urinary 500g',
                      productId: '1',
                      refId: '0001',
                      seller: '1',
                      skuName: 'Ração Royal Canin Feline Urinary 500g',
                    },
                  ],
                },
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000000',
                      brandName: 'Royal Canin',
                      offeringInfo: null,
                      offeringType: null,
                      offeringTypeId: null,
                    },
                    assemblies: [],
                    attachmentOfferings: [],
                    attachments: [],
                    availability: 'available',
                    bundleItems: [],
                    components: [],
                    detailUrl: '/racao-royal-canin-feline-urinary/p',
                    ean: '123456789',
                    id: '1',
                    imageUrl:
                      'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                    isGift: false,
                    listPrice: 30000,
                    manualPrice: 10000,
                    manufacturerCode: null,
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Ração Royal Canin Feline Urinary 500g',
                    offerings: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 15000,
                    priceTags: [
                      {
                        identifier: null,
                        isPercentual: false,
                        name: 'DISCOUNT@MANUALPRICE',
                        rawValue: -50,
                        value: -5000,
                      },
                    ],
                    priceValidUntil: '2021-02-27T14:59:00.8288784Z',
                    productCategories: { '1': 'Alimentação', '10': 'Ração Seca' },
                    productCategoryIds: '/1/10/',
                    productId: '1',
                    productRefId: '',
                    quantity: 1,
                    refId: '0001',
                    rewardValue: 0,
                    seller: '1',
                    sellerChain: ['1'],
                    sellingPrice: 10000,
                    skuName: 'Ração Royal Canin Feline Urinary 500g',
                    tax: 0,
                    uniqueId: 'E0F2B7AF5CD74D668F1E27537206912C',
                    unitMultiplier: 1,
                  },
                ],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: 'ede846222cd44046ba6c638442c3505a',
                paymentData: {
                  availableAccounts: [],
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
                              total: 10000,
                              value: 10000,
                            },
                          ],
                          total: 10000,
                          value: 10000,
                        },
                        {
                          count: 2,
                          hasInterestRate: false,
                          interestRate: 0,
                          sellerMerchantInstallments: [
                            {
                              count: 2,
                              hasInterestRate: false,
                              id: 'LOJADOBRENO',
                              interestRate: 0,
                              total: 10000,
                              value: 5000,
                            },
                          ],
                          total: 10000,
                          value: 5000,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '2',
                      value: 10000,
                    },
                  ],
                  paymentSystems: [
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2020-03-05T16:42:31.7836281Z',
                      groupName: 'creditCardPaymentGroup',
                      id: 2,
                      isCustom: false,
                      name: 'Visa',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '2',
                      template: 'creditCardPaymentGroup-template',
                      validator: {
                        cardCodeMask: '999',
                        cardCodeRegex: '^[0-9]{3}$',
                        mask: '9999 9999 9999 9999',
                        regex: '^4[0-9]{15}$',
                        useBillingAddress: true,
                        useCardHolderName: true,
                        useCvv: true,
                        useExpirationDate: true,
                        weights: [2, 1, 2, 1, 2],
                      },
                    },
                  ],
                  payments: [],
                },
                ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                salesChannel: '1',
                selectableGifts: [],
                sellers: [{ id: '1', logo: '', name: 'lojadobreno' }],
                shippingData: {
                  address: null,
                  availableAddresses: [],
                  logisticsInfo: [
                    {
                      addressId: null,
                      deliveryChannels: [{ id: 'pickup-in-point' }, { id: 'delivery' }],
                      itemId: '1',
                      itemIndex: 0,
                      selectedDeliveryChannel: 'delivery',
                      selectedSla: null,
                      shipsTo: ['BRA'],
                      slas: [],
                    },
                  ],
                  pickupPoints: [],
                  selectedAddresses: [],
                },
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [
                  { id: 'Items', name: 'Total dos Itens', value: 15000 },
                  { id: 'Discounts', name: 'Total dos Descontos', value: -5000 },
                ],
                userProfileId: null,
                userType: null,
                value: 10000,
              },
            },
          },
          description: '',
          headers: {},
        },
      },
      security: [],
      summary: 'Set single custom field value',
      tags: ['Custom data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.String(),
          appId: Type.String(),
          appFieldName: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetsinglecustomfieldvalueRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/checkout/pub/orderForm/:orderFormId/customData/:appId/:appFieldName',
    describeRoute({
      deprecated: false,
      description:
        'Your account may create `apps`, which contain custom fields, through the [Update orderForm configuration](https://developers.vtex.com/reference#updateorderformconfiguration) request. The value of a specific custom field can be removed by this request.\n\r\n\rTo do that, you need to inform in the URL the ID of the app you created with the configuration API (`appId`).\n\r\n\rYou also need to iform the specific field created in this app (identified by the `appFieldName` parameter, also passed through the URL) whose value you want to remove.',
      operationId: 'Removesinglecustomfieldvalue',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: null,
                commercialConditionData: null,
                customData: {
                  customApps: [{ fields: { testField2: 'testValue2' }, id: 'abcd', major: 1 }],
                },
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: {
                  items: [
                    {
                      assemblyOptions: [],
                      detailUrl: '/racao-royal-canin-feline-urinary/p',
                      ean: '123456789',
                      id: '1',
                      imageUrl:
                        'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                      name: 'Ração Royal Canin Feline Urinary 500g',
                      productId: '1',
                      refId: '0001',
                      seller: '1',
                      skuName: 'Ração Royal Canin Feline Urinary 500g',
                    },
                  ],
                },
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000000',
                      brandName: 'Royal Canin',
                      offeringInfo: null,
                      offeringType: null,
                      offeringTypeId: null,
                    },
                    assemblies: [],
                    attachmentOfferings: [],
                    attachments: [],
                    availability: 'available',
                    bundleItems: [],
                    components: [],
                    detailUrl: '/racao-royal-canin-feline-urinary/p',
                    ean: '123456789',
                    id: '1',
                    imageUrl:
                      'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                    isGift: false,
                    listPrice: 30000,
                    manualPrice: 10000,
                    manufacturerCode: null,
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Ração Royal Canin Feline Urinary 500g',
                    offerings: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 15000,
                    priceTags: [
                      {
                        identifier: null,
                        isPercentual: false,
                        name: 'DISCOUNT@MANUALPRICE',
                        rawValue: -50,
                        value: -5000,
                      },
                    ],
                    priceValidUntil: '2021-02-27T14:59:00.8288784Z',
                    productCategories: { '1': 'Alimentação', '10': 'Ração Seca' },
                    productCategoryIds: '/1/10/',
                    productId: '1',
                    productRefId: '',
                    quantity: 1,
                    refId: '0001',
                    rewardValue: 0,
                    seller: '1',
                    sellerChain: ['1'],
                    sellingPrice: 10000,
                    skuName: 'Ração Royal Canin Feline Urinary 500g',
                    tax: 0,
                    uniqueId: 'E0F2B7AF5CD74D668F1E27537206912C',
                    unitMultiplier: 1,
                  },
                ],
                itemsOrdination: null,
                loggedIn: false,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: 'ede846222cd44046ba6c638442c3505a',
                paymentData: {
                  availableAccounts: [],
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
                              total: 10000,
                              value: 10000,
                            },
                          ],
                          total: 10000,
                          value: 10000,
                        },
                        {
                          count: 2,
                          hasInterestRate: false,
                          interestRate: 0,
                          sellerMerchantInstallments: [
                            {
                              count: 2,
                              hasInterestRate: false,
                              id: 'LOJADOBRENO',
                              interestRate: 0,
                              total: 10000,
                              value: 5000,
                            },
                          ],
                          total: 10000,
                          value: 5000,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '2',
                      value: 10000,
                    },
                  ],
                  paymentSystems: [
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2020-03-05T16:42:31.7836281Z',
                      groupName: 'creditCardPaymentGroup',
                      id: 2,
                      isCustom: false,
                      name: 'Visa',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '2',
                      template: 'creditCardPaymentGroup-template',
                      validator: {
                        cardCodeMask: '999',
                        cardCodeRegex: '^[0-9]{3}$',
                        mask: '9999 9999 9999 9999',
                        regex: '^4[0-9]{15}$',
                        useBillingAddress: true,
                        useCardHolderName: true,
                        useCvv: true,
                        useExpirationDate: true,
                        weights: [2, 1, 2, 1, 2],
                      },
                    },
                  ],
                  payments: [],
                },
                ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                salesChannel: '1',
                selectableGifts: [],
                sellers: [{ id: '1', logo: '', name: 'lojadobreno' }],
                shippingData: {
                  address: null,
                  availableAddresses: [],
                  logisticsInfo: [
                    {
                      addressId: null,
                      deliveryChannels: [{ id: 'pickup-in-point' }, { id: 'delivery' }],
                      itemId: '1',
                      itemIndex: 0,
                      selectedDeliveryChannel: 'delivery',
                      selectedSla: null,
                      shipsTo: ['BRA'],
                      slas: [],
                    },
                  ],
                  pickupPoints: [],
                  selectedAddresses: [],
                },
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [
                  { id: 'Items', name: 'Total dos Itens', value: 15000 },
                  { id: 'Discounts', name: 'Total dos Descontos', value: -5000 },
                ],
                userProfileId: null,
                userType: null,
                value: 10000,
              },
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Remove single custom field value',
      tags: ['Custom data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.String(),
          appId: Type.String(),
          appFieldName: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/orderForm/:orderFormId/installments',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves possible amount of installments and respective values for a given cart with a given payment method.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\rThis endpoint can be used to get the installment options for only one payment method at a time.\n\r\n\rThis endpoint should be called only after the selected `orderForm` already has a `paymentData`.',
      operationId: 'GetCartInstallments',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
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
                        id: 'MyStore',
                        interestRate: 0,
                        total: 32000,
                        value: 32000,
                      },
                    ],
                    total: 32000,
                    value: 32000,
                  },
                  {
                    count: 2,
                    hasInterestRate: false,
                    interestRate: 0,
                    sellerMerchantInstallments: [
                      {
                        count: 2,
                        hasInterestRate: false,
                        id: 'MyStore',
                        interestRate: 0,
                        total: 32000,
                        value: 1600,
                      },
                    ],
                    total: 32000,
                    value: 1600,
                  },
                  {
                    count: 3,
                    hasInterestRate: false,
                    interestRate: 0,
                    sellerMerchantInstallments: [
                      {
                        count: 3,
                        hasInterestRate: false,
                        id: 'MyStore',
                        interestRate: 0,
                        total: 32000,
                        value: 10666,
                      },
                    ],
                    total: 32000,
                    value: 10666,
                  },
                ],
                paymentGroupName: null,
                paymentName: null,
                paymentSystem: '2',
                value: 32000,
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [],
      summary: 'Cart installments',
      tags: ['Shopping cart'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orderFormId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items',
    describeRoute({
      deprecated: false,
      description:
        'Use this request to add a new item to the shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 45 seconds.',
      operationId: 'Items',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                availableAccounts: [],
                availableAddresses: [
                  {
                    addressId: '666c2e830bd9474ab6f6cc53fb6dd2d2',
                    addressType: 'residential',
                    city: 'Brasília',
                    complement: '15º andar',
                    country: 'BRA',
                    geoCoordinates: [-47.924747467041016, -15.832582473754883],
                    isDisposable: true,
                    neighborhood: 'Copacabana',
                    number: '123',
                    postalCode: '70386000',
                    receiverName: 'Clark Kent',
                    reference: null,
                    state: 'DF',
                    street: 'Rua da minha casa',
                  },
                ],
                canEditData: true,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: false },
                clientProfileData: {
                  corporateDocument: null,
                  corporateName: null,
                  corporatePhone: null,
                  customerClass: null,
                  document: '12345678900',
                  documentType: 'cpf',
                  email: 'clark.kent@example.com',
                  firstName: 'Clark',
                  isCorporate: false,
                  lastName: 'Kent',
                  phone: '+5521998765432',
                  profileCompleteOnLoading: false,
                  profileErrorOnLoading: null,
                  stateInscription: null,
                  tradeName: null,
                },
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: {
                  items: [
                    {
                      assemblyOptions: [],
                      detailUrl: '/racao-royal-canin-feline-urinary/p',
                      ean: '123456789',
                      id: '1',
                      imageUrl:
                        'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                      name: 'Ração Royal Canin Feline Urinary 500g',
                      productId: '1',
                      refId: '0001',
                      seller: '1',
                      skuName: 'Ração Royal Canin Feline Urinary 500g',
                    },
                  ],
                },
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000000',
                      brandName: 'Brahma',
                      dimension: null,
                      offeringInfo: null,
                      offeringType: null,
                      offeringTypeId: null,
                    },
                    assemblies: [],
                    attachmentOfferings: [],
                    attachments: [],
                    availability: 'available',
                    bundleItems: [],
                    components: [],
                    detailUrl: '/chopp-brahma-claro-30l/p',
                    ean: null,
                    id: '2',
                    imageUrl:
                      'http://mystore.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                    isGift: false,
                    listPrice: 49900,
                    manualPrice: null,
                    manualPriceAppliedBy: null,
                    manufacturerCode: null,
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Chopp Brahma Claro 30L',
                    offerings: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 32890,
                    priceDefinition: {
                      calculatedSellingPrice: 32890,
                      sellingPrices: [{ quantity: 1, value: 32890 }],
                      total: 32890,
                    },
                    priceTags: [],
                    priceValidUntil: '2022-07-13T18:30:46Z',
                    productCategories: { '1': 'Bebidas' },
                    productCategoryIds: '/1/',
                    productId: '2005',
                    productRefId: '',
                    quantity: 3,
                    refId: 'CBC30L',
                    rewardValue: 0,
                    seller: '1',
                    sellerChain: ['1'],
                    sellingPrice: 32890,
                    skuName: 'Chopp Brahma Claro 30L',
                    tax: 0,
                    uniqueId: '9D6E447B3FF64CEDA33B17C01379C119',
                    unitMultiplier: 1,
                  },
                ],
                itemsOrdination: { ascending: true, criteria: 'NAME' },
                loggedIn: false,
                marketingData: {
                  coupon: 'free-shipping',
                  utmCampaign: 'Black friday',
                  utmMedium: 'CPC',
                  utmSource: 'app',
                  utmiCampaign: null,
                  utmiPart: null,
                  utmipage: null,
                },
                messages: [],
                openTextField: null,
                orderFormId: 'ede846222cd44046ba6c638442c3505a',
                paymentData: {
                  availableAccounts: [],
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
                              total: 15000,
                              value: 15000,
                            },
                          ],
                          total: 15000,
                          value: 15000,
                        },
                        {
                          count: 2,
                          hasInterestRate: false,
                          interestRate: 0,
                          sellerMerchantInstallments: [
                            {
                              count: 2,
                              hasInterestRate: false,
                              id: 'LOJADOBRENO',
                              interestRate: 0,
                              total: 15000,
                              value: 7500,
                            },
                          ],
                          total: 15000,
                          value: 7500,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '2',
                      value: 15000,
                    },
                  ],
                  paymentSystems: [
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2020-03-05T14:59:00.7879306Z',
                      groupName: 'creditCardPaymentGroup',
                      id: 2,
                      isCustom: false,
                      name: 'Visa',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '2',
                      template: 'creditCardPaymentGroup-template',
                      validator: {
                        cardCodeMask: '999',
                        cardCodeRegex: '^[0-3]{8}$',
                        mask: '9999 9999 9999 9999',
                        regex: '^2[1-8]{17}$',
                        useBillingAddress: true,
                        useCardHolderName: true,
                        useCvv: true,
                        useExpirationDate: true,
                        weights: [2, 1, 2, 1, 2, 1],
                      },
                    },
                  ],
                  payments: [],
                },
                profileProvider: 'VTEX',
                ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                salesChannel: '1',
                selectableGifts: [],
                sellers: [{ id: '1', logo: '', name: 'lojadobreno' }],
                shippingData: {
                  address: {
                    addressId: 'teste',
                    addressType: 'residential',
                    city: 'Brasília',
                    complement: '15º andar',
                    country: 'BRA',
                    geoCoordinates: [-47.924747467041016, -15.832582473754883],
                    isDisposable: true,
                    neighborhood: 'Copacabana',
                    number: '123',
                    postalCode: '70386000',
                    receiverName: 'Clark Kent',
                    reference: null,
                    state: 'DF',
                    street: 'Rua da minha casa',
                  },
                  availableAddresses: [
                    {
                      addressId: 'teste',
                      addressType: 'residential',
                      city: 'Rio de Janeiro',
                      complement: '15º andar',
                      country: 'BRA',
                      geoCoordinates: [-47.924747467041016, -15.832582473754883],
                      isDisposable: true,
                      neighborhood: 'Copacabana',
                      number: '123',
                      postalCode: '12345000',
                      receiverName: 'Clark Kent',
                      reference: null,
                      state: 'RJ',
                      street: 'Rua da minha casa',
                    },
                  ],
                  logisticsInfo: [
                    {
                      addressId: 'teste',
                      deliveryChannels: [{ id: 'delivery' }, { id: 'pickup-in-point' }],
                      itemId: '2',
                      itemIndex: 0,
                      selectedDeliveryChannel: 'delivery',
                      selectedSla: 'Normal',
                      shipsTo: ['BRA', 'COL', 'USA'],
                      slas: [
                        {
                          availableDeliveryWindows: [],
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
                          deliveryWindow: null,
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
                  pickupPoints: [],
                  selectedAddresses: [
                    {
                      addressId: 'teste',
                      addressType: 'residential',
                      city: 'Rio de Janeiro',
                      complement: '15º andar',
                      country: 'BRA',
                      geoCoordinates: [-47.924747467041016, -15.832582473754883],
                      isDisposable: true,
                      neighborhood: 'Copacabana',
                      number: '123',
                      postalCode: '12345000',
                      receiverName: 'Clark Kent',
                      reference: null,
                      state: 'RJ',
                      street: 'Rua da minha casa',
                    },
                  ],
                },
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  'currencySymboupdate cartl': 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [{ id: 'Items', name: 'Total dos Itens', value: 15000 }],
                userProfileId: 'fb542e51-5488-4c34-8d17-ed8fcf597a94',
                userType: null,
                value: 34390,
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    allowManualPrice: Type.Optional(
                      Type.Boolean({ description: 'Permission to modify item price manually.' }),
                    ),
                    availableAccounts: Type.Optional(
                      Type.Array(Type.String(), { description: 'Available accounts.' }),
                    ),
                    availableAddresses: Type.Optional(
                      Type.Array(
                        Type.Object({
                          addressId: Type.Optional(Type.String({ description: 'Address ID.' })),
                          addressType: Type.Optional(Type.String({ description: 'Address type.' })),
                          city: Type.Optional(Type.String({ description: 'City of the address.' })),
                          complement: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Complement to the address.' }),
                              Type.Null(),
                            ]),
                          ),
                          country: Type.Optional(
                            Type.String({
                              description: 'Country of the address. ISO three-letter code.',
                            }),
                          ),
                          geoCoordinates: Type.Optional(
                            Type.Array(Type.Number(), {
                              description:
                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                            }),
                          ),
                          isDisposable: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether address is disposable.',
                            }),
                          ),
                          neighborhood: Type.Optional(
                            Type.String({ description: 'Neighborhood of the address.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Number of the address.' }),
                          ),
                          receiverName: Type.Optional(
                            Type.String({ description: 'Name of the receiver.' }),
                          ),
                          reference: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Reference that may help in the location of the address.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          state: Type.Optional(
                            Type.String({ description: 'State of the address.' }),
                          ),
                          street: Type.Optional(
                            Type.String({ description: 'Street of the address.' }),
                          ),
                        }),
                        { description: 'Information on each available address.' },
                      ),
                    ),
                    canEditData: Type.Optional(
                      Type.Boolean({ description: 'Data can be edited.' }),
                    ),
                    clientPreferencesData: Type.Optional(
                      Type.Object(
                        {
                          locale: Type.Optional(
                            Type.String({
                              description: "Client's locale. Examples: `pt-BR` and `en-US`.",
                            }),
                          ),
                          optinNewsLetter: Type.Optional(
                            Type.Boolean({
                              description:
                                '`true` if the client opted to receive newsletter from the store.',
                              default: false,
                            }),
                          ),
                        },
                        {
                          description:
                            'Object containing preferences from the client who placed the order.',
                        },
                      ),
                    ),
                    clientProfileData: Type.Optional(
                      Type.Object(
                        {
                          corporateDocument: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Corporate document, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          corporateName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Company name, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          corporatePhone: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Corporate phone number, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          customerClass: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Customer class.' }),
                              Type.Null(),
                            ]),
                          ),
                          document: Type.Optional(
                            Type.String({ description: 'Document informed by the customer.' }),
                          ),
                          documentType: Type.Optional(
                            Type.String({
                              description: 'Type of the document informed by the customer.',
                            }),
                          ),
                          email: Type.Optional(Type.String({ description: 'Email address.' })),
                          firstName: Type.Optional(Type.String({ description: 'First name.' })),
                          isCorporate: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether the customer is a legal entity.',
                            }),
                          ),
                          lastName: Type.Optional(Type.String({ description: 'Last name.' })),
                          phone: Type.Optional(Type.String({ description: 'Phone number.' })),
                          profileCompleteOnLoading: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether profile is complete on loading.',
                            }),
                          ),
                          profileErrorOnLoading: Type.Optional(
                            Type.Union([
                              Type.Boolean({
                                description: 'Indicates whether profile presents error on loading.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          stateInscription: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'State inscription, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          tradeName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Trade name, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        { description: "Customer's profile information." },
                      ),
                    ),
                    commercialConditionData: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          { description: 'Object containing commercial condition information.' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    customData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Customer additional information.' }),
                        Type.Null(),
                      ]),
                    ),
                    giftRegistryData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Gift registry list information.' }),
                        Type.Null(),
                      ]),
                    ),
                    hooksData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Hooks information.' }),
                        Type.Null(),
                      ]),
                    ),
                    ignoreProfileData: Type.Optional(
                      Type.Boolean({ description: 'Ignore customer profile data.' }),
                    ),
                    invoiceData: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              "Object containing information pertinent to the order's invoice.",
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    isCheckedIn: Type.Optional(
                      Type.Boolean({ description: 'Indicates whether order is checked in.' }),
                    ),
                    itemMetadata: Type.Optional(
                      Type.Object(
                        {
                          items: Type.Optional(
                            Type.Array(
                              Type.Object({
                                detailUrl: Type.Optional(
                                  Type.String({ description: 'Detail URL.' }),
                                ),
                                ean: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'European Article Number.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                id: Type.Optional(Type.String({ description: 'Item ID.' })),
                                imageUrl: Type.Optional(Type.String({ description: 'Image URL.' })),
                                name: Type.Optional(Type.String({ description: 'Product name.' })),
                                productId: Type.Optional(
                                  Type.String({ description: 'Product ID.' }),
                                ),
                                refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                                seller: Type.Optional(Type.String({ description: 'Seller.' })),
                                skuName: Type.Optional(Type.String({ description: 'SKU name.' })),
                              }),
                              {
                                description:
                                  'List of objects containing metadata on each item in the order.',
                              },
                            ),
                          ),
                        },
                        { description: 'Item metadata.' },
                      ),
                    ),
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          additionalInfo: Type.Optional(
                            Type.Object(
                              {
                                brandId: Type.Optional(Type.String({ description: 'Brand ID.' })),
                                brandName: Type.Optional(
                                  Type.String({ description: 'Brand name.' }),
                                ),
                                dimension: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Dimension.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringInfo: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering information.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringType: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering type.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringTypeId: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering type ID.' }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'Additional information.' },
                            ),
                          ),
                          attachments: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array containing information on attachments.',
                            }),
                          ),
                          availability: Type.Optional(
                            Type.String({ description: 'Availability.' }),
                          ),
                          bundleItems: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.Integer({ description: 'Service identifier.' }),
                                ),
                                name: Type.Optional(Type.String({ description: 'Service name.' })),
                                price: Type.Optional(
                                  Type.Integer({ description: 'Service price in cents.' }),
                                ),
                                type: Type.Optional(Type.String({ description: 'Service type.' })),
                              }),
                              {
                                description:
                                  'Information on services sold along with the SKU. Example: a gift package.',
                              },
                            ),
                          ),
                          detailUrl: Type.Optional(Type.String({ description: 'Detail URL.' })),
                          ean: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'European Article Number.' }),
                              Type.Null(),
                            ]),
                          ),
                          id: Type.Optional(Type.String({ description: 'ID of the item.' })),
                          imageUrl: Type.Optional(Type.String({ description: 'Image URL.' })),
                          isGift: Type.Optional(
                            Type.Boolean({ description: 'Indicates whether item is a gift.' }),
                          ),
                          listPrice: Type.Optional(
                            Type.Integer({ description: 'List price in cents.' }),
                          ),
                          manualPrice: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'Manual price in cents.' }),
                              Type.Null(),
                            ]),
                          ),
                          manualPriceAppliedBy: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'User that applied the manual price, if that is the case.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          manufacturerCode: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Manufacturer code.' }),
                              Type.Null(),
                            ]),
                          ),
                          measurementUnit: Type.Optional(
                            Type.String({ description: 'Measurement unit.' }),
                          ),
                          modalType: Type.Optional(
                            Type.Union([Type.String({ description: 'Modal type.' }), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String({ description: 'Product name.' })),
                          parentAssemblyBinding: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Parent assembly binding.' }),
                              Type.Null(),
                            ]),
                          ),
                          parentItemIndex: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'Parent item index.' }),
                              Type.Null(),
                            ]),
                          ),
                          preSaleDate: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Presale date.' }),
                              Type.Null(),
                            ]),
                          ),
                          price: Type.Optional(Type.Integer({ description: 'Price in cents.' })),
                          priceDefinition: Type.Optional(
                            Type.Object(
                              {
                                calculatedSellingPrice: Type.Optional(
                                  Type.Integer({
                                    description:
                                      "Item's calculated unitary selling price in cents.",
                                  }),
                                ),
                                sellingPrices: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Rounding quantity, meaning how many items are rounded to this value.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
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
                                total: Type.Optional(
                                  Type.Integer({
                                    description: 'Total value for all units of the item in cents.',
                                  }),
                                ),
                              },
                              {
                                description: 'Price information for all units of a specific item.',
                              },
                            ),
                          ),
                          priceTags: Type.Optional(
                            Type.Array(
                              Type.Object({
                                identifier: Type.Optional(
                                  Type.String({ description: 'Price tag identifier.' }),
                                ),
                                isPercentual: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicates whether price tag value is applied through a percentage.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Price tag name.' }),
                                ),
                                rawValue: Type.Optional(
                                  Type.Integer({ description: 'Price tag raw value.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({ description: 'Price tag value.' }),
                                ),
                              }),
                              {
                                description:
                                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              },
                            ),
                          ),
                          priceValidUntil: Type.Optional(
                            Type.String({ description: 'Price expiration date and time.' }),
                          ),
                          productCategories: Type.Optional(
                            Type.Object(
                              {
                                '{ID}': Type.Optional(
                                  Type.String({
                                    description:
                                      'Product category corresponding to the ID in the field key.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Object, where each field is an ID from `productCategoryIds`.',
                              },
                            ),
                          ),
                          productCategoryIds: Type.Optional(
                            Type.String({ description: 'Product category IDs.' }),
                          ),
                          productId: Type.Optional(Type.String({ description: 'Product ID.' })),
                          productRefId: Type.Optional(
                            Type.String({ description: 'Product Ref ID.' }),
                          ),
                          quantity: Type.Optional(Type.Integer({ description: 'Quantity.' })),
                          refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                          rewardValue: Type.Optional(
                            Type.Integer({ description: 'Reward value in cents.' }),
                          ),
                          seller: Type.Optional(Type.String({ description: 'Seller.' })),
                          sellerChain: Type.Optional(
                            Type.Array(Type.String({ description: 'Seller.' }), {
                              description:
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                            }),
                          ),
                          sellingPrice: Type.Optional(
                            Type.Integer({
                              description:
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                            }),
                          ),
                          skuName: Type.Optional(Type.String({ description: 'SKU name.' })),
                          tax: Type.Optional(Type.Integer({ description: 'Tax value in cents.' })),
                          uniqueId: Type.Optional(Type.String({ description: 'Unique ID.' })),
                          unitMultiplier: Type.Optional(
                            Type.Integer({ description: 'Unit multiplier.' }),
                          ),
                        }),
                        { description: 'Information on each item in the order.' },
                      ),
                    ),
                    itemsOrdination: Type.Optional(
                      Type.Object(
                        {
                          ascending: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether the ordering is ascending.',
                            }),
                          ),
                          criteria: Type.Optional(
                            Type.String({
                              description: 'Criteria adopted to order the items in the list.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Object containing information about the ordering of items within the orderForm.',
                        },
                      ),
                    ),
                    loggedIn: Type.Optional(
                      Type.Boolean({
                        description: 'Indicates whether the user is logged into the store.',
                      }),
                    ),
                    marketingData: Type.Optional(
                      Type.Object(
                        {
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
                          utmMedium: Type.Optional(
                            Type.String({ description: 'UTM medium.', default: 'CPC' }),
                          ),
                          utmSource: Type.Optional(
                            Type.String({ description: 'UTM source.', default: 'Facebook' }),
                          ),
                          utmiCampaign: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_campaign (internal utm).',
                                default: 'utmi_campaign-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          utmiPage: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_page (internal utm).',
                                default: 'utmi_page-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          utmiPart: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_part (internal utm).',
                                default: 'utmi_part-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                        },
                      ),
                    ),
                    messages: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array containing an object for each message generated by our servers while processing the request.',
                      }),
                    ),
                    openTextField: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
                          default: 'open-text-example',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    orderFormId: Type.Optional(
                      Type.String({
                        description: 'ID of the orderForm corresponding to a specific cart.',
                      }),
                    ),
                    paymentData: Type.Optional(
                      Type.Object(
                        {
                          giftCards: Type.Optional(
                            Type.Array(
                              Type.Object({
                                balance: Type.Optional(
                                  Type.Integer({ description: 'Gift card balance in cents.' }),
                                ),
                                id: Type.Optional(Type.String({ description: 'Gift card ID.' })),
                                inUse: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether gift card is in use.',
                                  }),
                                ),
                                isSpecialCard: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether gift card is special.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Gift card name.' }),
                                ),
                                redemptionCode: Type.Optional(
                                  Type.String({ description: 'Gift card redemption code.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({ description: 'Gift card value in cents.' }),
                                ),
                              }),
                              { description: 'Gift card information, if it applies to the order.' },
                            ),
                          ),
                          transactions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                isActive: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether transaction is active.',
                                  }),
                                ),
                                merchantName: Type.Optional(
                                  Type.String({ description: 'Merchant name.' }),
                                ),
                                payments: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      accountId: Type.Optional(
                                        Type.String({ description: 'Account ID.' }),
                                      ),
                                      bin: Type.Optional(Type.String({ description: 'Bin.' })),
                                      installments: Type.Optional(
                                        Type.Integer({ description: 'Number of installments.' }),
                                      ),
                                      paymentSystem: Type.Optional(
                                        Type.String({ description: 'Payment system.' }),
                                      ),
                                      referenceValue: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Value including interest, in case it applies. Displayed in cents.',
                                        }),
                                      ),
                                    }),
                                    { description: 'Information on each payment.' },
                                  ),
                                ),
                                sharedTransaction: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whather transaction is shared.',
                                  }),
                                ),
                                transactionId: Type.Optional(
                                  Type.String({ description: 'Transaction ID.' }),
                                ),
                              }),
                              {
                                description:
                                  'Information on each transaction pertinent to the order.',
                              },
                            ),
                          ),
                        },
                        { description: "Information on the order's payment." },
                      ),
                    ),
                    profileProvider: Type.Optional(
                      Type.String({ description: 'Profile provider.' }),
                    ),
                    ratesAndBenefitsData: Type.Optional(
                      Type.Object(
                        {
                          rateAndBenefitsIdentifiers: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List with rates and benefits identifiers.',
                            }),
                          ),
                          teaser: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List with rates and benefits teasers.',
                            }),
                          ),
                        },
                        {
                          description: 'Information on rates and benefits that apply to the order.',
                        },
                      ),
                    ),
                    salesChannel: Type.Optional(
                      Type.String({
                        description:
                          'Attribute created by the seller, in their VTEX store configuration.',
                      }),
                    ),
                    selectableGifts: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Array containing the data of the item selected as a gift.',
                      }),
                    ),
                    sellers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'Seller ID.' })),
                          logo: Type.Optional(
                            Type.Union([Type.String({ description: 'Seller logo.' }), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String({ description: 'Seller name.' })),
                        }),
                        { description: 'Information on each seller.' },
                      ),
                    ),
                    shippingData: Type.Optional(
                      Type.Object(
                        {
                          address: Type.Optional(
                            Type.Object(
                              {
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement to the shipping address, in case it applies.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.Number(), {
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
                                ),
                              },
                              { description: 'Address information.' },
                            ),
                          ),
                          availableAddresses: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.String({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.Number(), {
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
                                ),
                              }),
                              {
                                description:
                                  'Array with information on the available addresses for the order.',
                              },
                            ),
                          ),
                          logisticsInfo: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                deliveryChannels: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      id: Type.Optional(
                                        Type.String({ description: 'Delivery channel ID.' }),
                                      ),
                                    }),
                                    { description: 'List of available delivery channels.' },
                                  ),
                                ),
                                itemId: Type.Optional(Type.String({ description: 'Item ID.' })),
                                itemIndex: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Index corresponding to the position of the object in the `items` array.',
                                  }),
                                ),
                                selectedDeliveryChannel: Type.Optional(
                                  Type.String({
                                    description: 'Delivery channel selected by the customer.',
                                  }),
                                ),
                                selectedSla: Type.Optional(
                                  Type.String({ description: 'SLA selected by the customer.' }),
                                ),
                                shipsTo: Type.Optional(
                                  Type.Array(
                                    Type.String({ description: 'Three letter country code.' }),
                                    {
                                      description:
                                        'List of countries that the item may be shipped to.',
                                    },
                                  ),
                                ),
                                slas: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      deliveryChannel: Type.Optional(
                                        Type.String({ description: 'Delivery channel.' }),
                                      ),
                                      deliveryIds: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            courierId: Type.Optional(
                                              Type.String({ description: 'Courier ID.' }),
                                            ),
                                            courierName: Type.Optional(
                                              Type.String({ description: 'Courier name.' }),
                                            ),
                                            dockId: Type.Optional(
                                              Type.String({ description: 'Warehouse ID.' }),
                                            ),
                                            quantity: Type.Optional(
                                              Type.Integer({ description: 'Quantity.' }),
                                            ),
                                            warehouseId: Type.Optional(
                                              Type.String({ description: 'Warehouse ID.' }),
                                            ),
                                          }),
                                          { description: 'Information on each delivery ID.' },
                                        ),
                                      ),
                                      id: Type.Optional(Type.String({ description: 'SLA ID.' })),
                                      listPrice: Type.Optional(
                                        Type.Integer({ description: 'List price in cents.' }),
                                      ),
                                      lockTTL: Type.Optional(
                                        Type.String({ description: 'Estimate date of delivery.' }),
                                      ),
                                      name: Type.Optional(
                                        Type.String({ description: 'SLA name.' }),
                                      ),
                                      pickupDistance: Type.Optional(
                                        Type.Integer({ description: 'Pickup point distance.' }),
                                      ),
                                      pickupPointId: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Pickup point ID.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      pickupStoreInfo: Type.Optional(
                                        Type.Object(
                                          {
                                            additionalInfo: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Additional information.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            address: Type.Optional(
                                              Type.Union([
                                                Type.Object(
                                                  {
                                                    addressType: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Type of address. For example, `Residential` or `Pickup`.',
                                                      }),
                                                    ),
                                                    city: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'City of the shipping address.',
                                                      }),
                                                    ),
                                                    complement: Type.Optional(
                                                      Type.Union([
                                                        Type.String({
                                                          description:
                                                            'Complement to the shipping address, in case it applies.',
                                                        }),
                                                        Type.Null(),
                                                      ]),
                                                    ),
                                                    country: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Three letter ISO code of the country of the shipping address.',
                                                      }),
                                                    ),
                                                    geoCoordinates: Type.Optional(
                                                      Type.Array(Type.Number(), {
                                                        description:
                                                          'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                                      }),
                                                    ),
                                                    neighborhood: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Neighborhood of the shipping address.',
                                                      }),
                                                    ),
                                                    number: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Number of the building, house or apartment in the shipping address.',
                                                      }),
                                                    ),
                                                    postalCode: Type.Optional(
                                                      Type.String({ description: 'Postal code.' }),
                                                    ),
                                                    reference: Type.Optional(
                                                      Type.Union([
                                                        Type.String({
                                                          description:
                                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                        }),
                                                        Type.Null(),
                                                      ]),
                                                    ),
                                                    state: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'State of the shipping address.',
                                                      }),
                                                    ),
                                                    street: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Street of the shipping address.',
                                                      }),
                                                    ),
                                                  },
                                                  { description: 'Address information.' },
                                                ),
                                                Type.Null(),
                                              ]),
                                            ),
                                            dockId: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Corresponding dock ID.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            friendlyName: Type.Optional(
                                              Type.Union([
                                                Type.String({ description: 'Friendly name.' }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            isPickupStore: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'Indicates whether it is the pickup store.',
                                              }),
                                            ),
                                          },
                                          { description: 'Information on the pickup store.' },
                                        ),
                                      ),
                                      polygonName: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Polygon name.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      price: Type.Optional(
                                        Type.Integer({ description: 'Price in cents.' }),
                                      ),
                                      shippingEstimate: Type.Optional(
                                        Type.String({
                                          description:
                                            'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                                        }),
                                      ),
                                      shippingEstimateDate: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Shipping estimate date.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      tax: Type.Optional(
                                        Type.Integer({ description: 'Tax in cents.' }),
                                      ),
                                      transitTime: Type.Optional(
                                        Type.String({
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
                          selectedAddresses: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.String({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.Number(), {
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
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
                    storeId: Type.Optional(
                      Type.Union([Type.String({ description: 'ID of the store.' }), Type.Null()]),
                    ),
                    storePreferencesData: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
                        },
                      ),
                    ),
                    subscriptionData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Subscription information.' }),
                        Type.Null(),
                      ]),
                    ),
                    totalizers: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                      }),
                    ),
                    userProfileId: Type.Optional(
                      Type.String({
                        description: 'Unique ID associated with the customer profile.',
                      }),
                    ),
                    userType: Type.Optional(
                      Type.Union([Type.String({ description: 'User type.' }), Type.Null()]),
                    ),
                    value: Type.Optional(
                      Type.Integer({
                        description:
                          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Add cart items',
      tags: ['Shopping cart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowedOutdatedData: Type.Optional(Type.Array(Type.Any(), { default: ['paymentData'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/removeAll',
    describeRoute({
      deprecated: false,
      description:
        'This request removes all items from a given cart, leaving it empty.\r\n\r\nYou must send an empty JSON in the body of the request.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\n**Important**: **Request Body** must always be sent with empty value "{ }" in this endpoint.',
      operationId: 'RemoveAllItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allowManualPrice: false,
                    canEditData: true,
                    checkedInPickupPointId: null,
                    clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                    clientProfileData: {
                      corporateDocument: null,
                      corporateName: null,
                      corporatePhone: null,
                      customerClass: null,
                      document: '769387308',
                      documentType: 'dni',
                      email: 'john.doe@google.com',
                      firstName: 'John',
                      isCorporate: false,
                      lastName: 'Doe',
                      phone: '+5491111223344',
                      profileCompleteOnLoading: false,
                      profileErrorOnLoading: false,
                      stateInscription: null,
                      tradeName: null,
                    },
                    commercialConditionData: null,
                    customData: null,
                    giftRegistryData: null,
                    hooksData: null,
                    ignoreProfileData: false,
                    invoiceData: null,
                    isCheckedIn: false,
                    itemMetadata: { items: [] },
                    items: [],
                    itemsOrdination: null,
                    loggedIn: false,
                    marketingData: null,
                    messages: [],
                    openTextField: null,
                    orderFormId: 'ede846222cd44046ba6c638442c3505a',
                    paymentData: {
                      availableAccounts: [],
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
                                  total: 15000,
                                  value: 15000,
                                },
                              ],
                              total: 15000,
                              value: 15000,
                            },
                          ],
                          paymentGroupName: null,
                          paymentName: null,
                          paymentSystem: '2',
                          value: 15000,
                        },
                      ],
                      paymentSystems: [
                        {
                          availablePayments: null,
                          description: null,
                          dueDate: '2020-03-05T14:23:23.8196668Z',
                          groupName: 'creditCardPaymentGroup',
                          id: 4,
                          isCustom: false,
                          name: 'Mastercard',
                          requiresAuthentication: false,
                          requiresDocument: false,
                          stringId: '4',
                          template: 'creditCardPaymentGroup-template',
                          validator: {
                            cardCodeMask: '999',
                            cardCodeRegex: '^[1-3]{9}$',
                            mask: '9999 9999 9999 9999',
                            regex:
                              '^((5(([1-2]|[5-5])[0-3]{8}|0((2|9)([0-2]{5}))|1(0(5((0|[4-8])[1-7]{6})|([2-3]|[1-9])[0-9]{6})|[1-9][0-9]{7})))|((508116)\\d{4,10})|((502121)\\d{4,10})|((589916)\\d{4,10})|(2[0-9]{15})|(67[0-9]{14})|(506387)\\d{4,10})',
                            useBillingAddress: true,
                            useCardHolderName: true,
                            useCvv: true,
                            useExpirationDate: true,
                            weights: [2, 1, 2, 1, 2],
                          },
                        },
                      ],
                      payments: [],
                    },
                    ratesAndBenefitsData: null,
                    salesChannel: '1',
                    selectableGifts: [],
                    sellers: [],
                    shippingData: {
                      address: null,
                      availableAddresses: [],
                      logisticsInfo: [],
                      pickupPoints: [],
                      selectedAddresses: [],
                    },
                    storeId: null,
                    storePreferencesData: {
                      countryCode: 'BRA',
                      currencyCode: 'BRL',
                      currencyFormatInfo: {
                        currencyDecimalDigits: 2,
                        currencyDecimalSeparator: ',',
                        currencyGroupSeparator: '.',
                        currencyGroupSize: 3,
                        startsWithCurrencySymbol: true,
                      },
                      currencyLocale: 1046,
                      currencySymbol: 'R$',
                      saveUserData: true,
                      timeZone: 'E. South America Standard Time',
                    },
                    subscriptionData: null,
                    totalizers: [],
                    userProfileId: null,
                    userType: null,
                    value: 0,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
          headers: {},
        },
      },
      security: [],
      summary: 'Remove all items',
      tags: ['Shopping cart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Optional(Type.Object({}, { description: 'This object must be empty.', default: {} })),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/items/update',
    describeRoute({
      deprecated: false,
      description:
        'You can use this request to:\n\r\n\r1. Change the quantity of one or more items in a specific cart.\n\r2. Remove an item from the cart (by sending the `quantity` value = `0` in the request body).\r\n\r\n**Important**: To remove all items from the cart at the same time, use the [Remove all items](https://developers.vtex.com/vtex-rest-api/reference/removeallitems) endpoint.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure that represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 45 seconds.',
      operationId: 'ItemsUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                availableAccounts: [],
                availableAddresses: [
                  {
                    addressId: '666c2e830bd9474ab6f6cc53fb6dd2d2',
                    addressType: 'residential',
                    city: 'Brasília',
                    complement: '15º andar',
                    country: 'BRA',
                    geoCoordinates: ['-47.924747467041016', '-15.832582473754883'],
                    isDisposable: true,
                    neighborhood: 'Copacabana',
                    number: '123',
                    postalCode: '70386000',
                    receiverName: 'Clark Kent',
                    reference: null,
                    state: 'DF',
                    street: 'Rua da minha casa',
                  },
                ],
                canEditData: true,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: false },
                clientProfileData: {
                  corporateDocument: null,
                  corporateName: null,
                  corporatePhone: null,
                  customerClass: null,
                  document: '12345678900',
                  documentType: 'cpf',
                  email: 'clark.kent@example.com',
                  firstName: 'Clark',
                  isCorporate: false,
                  lastName: 'Kent',
                  phone: '+5521998765432',
                  profileCompleteOnLoading: false,
                  profileErrorOnLoading: null,
                  stateInscription: null,
                  tradeName: null,
                },
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: {
                  items: [
                    {
                      assemblyOptions: [],
                      detailUrl: '/racao-royal-canin-feline-urinary/p',
                      ean: '123456789',
                      id: '1',
                      imageUrl:
                        'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                      name: 'Ração Royal Canin Feline Urinary 500g',
                      productId: '1',
                      refId: '0001',
                      seller: '1',
                      skuName: 'Ração Royal Canin Feline Urinary 500g',
                    },
                  ],
                },
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000000',
                      brandName: 'Brahma',
                      dimension: null,
                      offeringInfo: null,
                      offeringType: null,
                      offeringTypeId: null,
                    },
                    assemblies: [],
                    attachmentOfferings: [],
                    attachments: [],
                    availability: 'available',
                    bundleItems: [],
                    components: [],
                    detailUrl: '/chopp-brahma-claro-30l/p',
                    ean: null,
                    id: '2',
                    imageUrl:
                      'http://mystore.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                    isGift: false,
                    listPrice: 49900,
                    manualPrice: null,
                    manualPriceAppliedBy: null,
                    manufacturerCode: null,
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Chopp Brahma Claro 30L',
                    offerings: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 32890,
                    priceDefinition: {
                      calculatedSellingPrice: 32890,
                      sellingPrices: [{ quantity: 1, value: 32890 }],
                      total: 32890,
                    },
                    priceTags: [],
                    priceValidUntil: '2022-07-13T18:30:46Z',
                    productCategories: { '1': 'Bebidas' },
                    productCategoryIds: '/1/',
                    productId: '2',
                    productRefId: '',
                    quantity: 1,
                    refId: 'CBC30L',
                    rewardValue: 0,
                    seller: '1',
                    sellerChain: ['1'],
                    sellingPrice: 32890,
                    skuName: 'Chopp Brahma Claro 30L',
                    tax: 0,
                    uniqueId: '9D6E447B3FF64CEDA33B17C01379C119',
                    unitMultiplier: 1,
                  },
                ],
                itemsOrdination: { ascending: true, criteria: 'NAME' },
                loggedIn: false,
                marketingData: {
                  coupon: 'free-shipping',
                  utmCampaign: 'Black friday',
                  utmMedium: 'CPC',
                  utmSource: 'app',
                  utmiCampaign: null,
                  utmiPart: null,
                  utmipage: null,
                },
                messages: [],
                openTextField: null,
                orderFormId: 'ede846222cd44046ba6c638442c3505a',
                paymentData: {
                  availableAccounts: [],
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
                              total: 15000,
                              value: 15000,
                            },
                          ],
                          total: 15000,
                          value: 15000,
                        },
                        {
                          count: 2,
                          hasInterestRate: false,
                          interestRate: 0,
                          sellerMerchantInstallments: [
                            {
                              count: 2,
                              hasInterestRate: false,
                              id: 'LOJADOBRENO',
                              interestRate: 0,
                              total: 15000,
                              value: 7500,
                            },
                          ],
                          total: 15000,
                          value: 7500,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '2',
                      value: 15000,
                    },
                  ],
                  paymentSystems: [
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2020-03-05T14:59:00.7879306Z',
                      groupName: 'creditCardPaymentGroup',
                      id: 2,
                      isCustom: false,
                      name: 'Visa',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '2',
                      template: 'creditCardPaymentGroup-template',
                      validator: {
                        cardCodeMask: '999',
                        cardCodeRegex: '^[0-3]{8}$',
                        mask: '9999 9999 9999 9999',
                        regex: '^2[1-8]{17}$',
                        useBillingAddress: true,
                        useCardHolderName: true,
                        useCvv: true,
                        useExpirationDate: true,
                        weights: [2, 1, 2, 1, 2, 1],
                      },
                    },
                  ],
                  payments: [],
                },
                profileProvider: 'VTEX',
                ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                salesChannel: '1',
                selectableGifts: [],
                sellers: [{ id: '1', logo: '', name: 'lojadobreno' }],
                shippingData: {
                  address: {
                    addressId: 'teste',
                    addressType: 'residential',
                    city: 'Brasília',
                    complement: '15º andar',
                    country: 'BRA',
                    geoCoordinates: ['-47.924747467041016', '-15.832582473754883'],
                    isDisposable: true,
                    neighborhood: 'Copacabana',
                    number: '123',
                    postalCode: '70386000',
                    receiverName: 'Clark Kent',
                    reference: null,
                    state: 'DF',
                    street: 'Rua da minha casa',
                  },
                  availableAddresses: [
                    {
                      addressId: 'teste',
                      addressType: 'residential',
                      city: 'Rio de Janeiro',
                      complement: '15º andar',
                      country: 'BRA',
                      geoCoordinates: ['-47.924747467041016', '-15.832582473754883'],
                      isDisposable: true,
                      neighborhood: 'Copacabana',
                      number: '123',
                      postalCode: '12345000',
                      receiverName: 'Clark Kent',
                      reference: null,
                      state: 'RJ',
                      street: 'Rua da minha casa',
                    },
                  ],
                  logisticsInfo: [
                    {
                      addressId: 'teste',
                      deliveryChannels: [{ id: 'delivery' }, { id: 'pickup-in-point' }],
                      itemId: '2',
                      itemIndex: 0,
                      selectedDeliveryChannel: 'delivery',
                      selectedSla: 'Normal',
                      shipsTo: ['BRA', 'COL', 'USA'],
                      slas: [
                        {
                          availableDeliveryWindows: [],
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
                          deliveryWindow: null,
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
                  pickupPoints: [],
                  selectedAddresses: [
                    {
                      addressId: 'teste',
                      addressType: 'residential',
                      city: 'Rio de Janeiro',
                      complement: '15º andar',
                      country: 'BRA',
                      geoCoordinates: ['-47.924747467041016', '-15.832582473754883'],
                      isDisposable: true,
                      neighborhood: 'Copacabana',
                      number: '123',
                      postalCode: '12345000',
                      receiverName: 'Clark Kent',
                      reference: null,
                      state: 'RJ',
                      street: 'Rua da minha casa',
                    },
                  ],
                },
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  'currencySymboupdate cartl': 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [{ id: 'Items', name: 'Total dos Itens', value: 15000 }],
                userProfileId: 'fb542e51-5488-4c34-8d17-ed8fcf597a94',
                userType: null,
                value: 34390,
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    allowManualPrice: Type.Optional(
                      Type.Boolean({ description: 'Permission to modify item price manually.' }),
                    ),
                    availableAccounts: Type.Optional(
                      Type.Array(Type.String(), { description: 'Available accounts.' }),
                    ),
                    availableAddresses: Type.Optional(
                      Type.Array(
                        Type.Object({
                          addressId: Type.Optional(Type.String({ description: 'Address ID.' })),
                          addressType: Type.Optional(Type.String({ description: 'Address type.' })),
                          city: Type.Optional(Type.String({ description: 'City of the address.' })),
                          complement: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Complement to the address.' }),
                              Type.Null(),
                            ]),
                          ),
                          country: Type.Optional(
                            Type.String({
                              description: 'Country of the address. ISO three-letter code.',
                            }),
                          ),
                          geoCoordinates: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List with the two geocoordinates.',
                            }),
                          ),
                          isDisposable: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether address is disposable.',
                            }),
                          ),
                          neighborhood: Type.Optional(
                            Type.String({ description: 'Neighborhood of the address.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Number of the address.' }),
                          ),
                          receiverName: Type.Optional(
                            Type.String({ description: 'Name of the receiver.' }),
                          ),
                          reference: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Reference that may help in the location of the address.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          state: Type.Optional(
                            Type.String({ description: 'State of the address.' }),
                          ),
                          street: Type.Optional(
                            Type.String({ description: 'Street of the address.' }),
                          ),
                        }),
                        { description: 'Information on each available address.' },
                      ),
                    ),
                    canEditData: Type.Optional(
                      Type.Boolean({ description: 'Data can be edited.' }),
                    ),
                    clientPreferencesData: Type.Optional(
                      Type.Object(
                        {
                          locale: Type.Optional(
                            Type.String({
                              description: "Client's locale. Examples: `pt-BR` and `en-US`.",
                            }),
                          ),
                          optinNewsLetter: Type.Optional(
                            Type.Boolean({
                              description:
                                '`true` if the client opted to receive newsletter from the store.',
                              default: false,
                            }),
                          ),
                        },
                        {
                          description:
                            'Object containing preferences from the client who placed the order.',
                        },
                      ),
                    ),
                    clientProfileData: Type.Optional(
                      Type.Object(
                        {
                          corporateDocument: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Corporate document, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          corporateName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Company name, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          corporatePhone: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Corporate phone number, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          customerClass: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Customer class.' }),
                              Type.Null(),
                            ]),
                          ),
                          document: Type.Optional(
                            Type.String({ description: 'Document informed by the customer.' }),
                          ),
                          documentType: Type.Optional(
                            Type.String({
                              description: 'Type of the document informed by the customer.',
                            }),
                          ),
                          email: Type.Optional(Type.String({ description: 'Email address.' })),
                          firstName: Type.Optional(Type.String({ description: 'First name.' })),
                          isCorporate: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether the customer is a legal entity.',
                            }),
                          ),
                          lastName: Type.Optional(Type.String({ description: 'Last name.' })),
                          phone: Type.Optional(Type.String({ description: 'Phone number.' })),
                          profileCompleteOnLoading: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether profile is complete on loading.',
                            }),
                          ),
                          profileErrorOnLoading: Type.Optional(
                            Type.Union([
                              Type.Boolean({
                                description: 'Indicates whether profile presents error on loading.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          stateInscription: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'State inscription, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          tradeName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Trade name, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        { description: "Customer's profile information." },
                      ),
                    ),
                    commercialConditionData: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          { description: 'Object containing commercial condition information.' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    customData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Customer additional information.' }),
                        Type.Null(),
                      ]),
                    ),
                    giftRegistryData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Gift registry list information.' }),
                        Type.Null(),
                      ]),
                    ),
                    hooksData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Hooks information.' }),
                        Type.Null(),
                      ]),
                    ),
                    ignoreProfileData: Type.Optional(
                      Type.Boolean({ description: 'Ignore customer profile data.' }),
                    ),
                    invoiceData: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              "Object containing information pertinent to the order's invoice.",
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    isCheckedIn: Type.Optional(
                      Type.Boolean({ description: 'Indicates whether order is checked in.' }),
                    ),
                    itemMetadata: Type.Optional(
                      Type.Object(
                        {
                          items: Type.Optional(
                            Type.Array(
                              Type.Object({
                                detailUrl: Type.Optional(
                                  Type.String({ description: 'Detail URL.' }),
                                ),
                                ean: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'European Article Number.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                id: Type.Optional(Type.String({ description: 'Item ID.' })),
                                imageUrl: Type.Optional(Type.String({ description: 'Image URL.' })),
                                name: Type.Optional(Type.String({ description: 'Product name.' })),
                                productId: Type.Optional(
                                  Type.String({ description: 'Product ID.' }),
                                ),
                                refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                                seller: Type.Optional(Type.String({ description: 'Seller.' })),
                                skuName: Type.Optional(Type.String({ description: 'SKU name.' })),
                              }),
                              {
                                description:
                                  'List of objects containing metadata on each item in the order.',
                              },
                            ),
                          ),
                        },
                        { description: 'Item metadata.' },
                      ),
                    ),
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          additionalInfo: Type.Optional(
                            Type.Object(
                              {
                                brandId: Type.Optional(Type.String({ description: 'Brand ID.' })),
                                brandName: Type.Optional(
                                  Type.String({ description: 'Brand name.' }),
                                ),
                                dimension: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Dimension.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringInfo: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering information.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringType: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering type.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringTypeId: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering type ID.' }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'Additional information.' },
                            ),
                          ),
                          attachments: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array containing information on attachments.',
                            }),
                          ),
                          availability: Type.Optional(
                            Type.String({ description: 'Availability.' }),
                          ),
                          bundleItems: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.Integer({ description: 'Service identifier.' }),
                                ),
                                name: Type.Optional(Type.String({ description: 'Service name.' })),
                                price: Type.Optional(
                                  Type.Integer({ description: 'Service price in cents.' }),
                                ),
                                type: Type.Optional(Type.String({ description: 'Service type.' })),
                              }),
                              {
                                description:
                                  'Information on services sold along with the SKU. Example: a gift package.',
                              },
                            ),
                          ),
                          detailUrl: Type.Optional(Type.String({ description: 'Detail URL.' })),
                          ean: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'European Article Number.' }),
                              Type.Null(),
                            ]),
                          ),
                          id: Type.Optional(Type.String({ description: 'ID of the item.' })),
                          imageUrl: Type.Optional(Type.String({ description: 'Image URL.' })),
                          isGift: Type.Optional(
                            Type.Boolean({ description: 'Indicates whether item is a gift.' }),
                          ),
                          listPrice: Type.Optional(
                            Type.Integer({ description: 'List price in cents.' }),
                          ),
                          manualPrice: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'Manual price in cents.' }),
                              Type.Null(),
                            ]),
                          ),
                          manualPriceAppliedBy: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'User that applied the manual price, if that is the case.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          manufacturerCode: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Manufacturer code.' }),
                              Type.Null(),
                            ]),
                          ),
                          measurementUnit: Type.Optional(
                            Type.String({ description: 'Measurement unit.' }),
                          ),
                          modalType: Type.Optional(
                            Type.Union([Type.String({ description: 'Modal type.' }), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String({ description: 'Product name.' })),
                          parentAssemblyBinding: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Parent assembly binding.' }),
                              Type.Null(),
                            ]),
                          ),
                          parentItemIndex: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'Parent item index.' }),
                              Type.Null(),
                            ]),
                          ),
                          preSaleDate: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Presale date.' }),
                              Type.Null(),
                            ]),
                          ),
                          price: Type.Optional(Type.Integer({ description: 'Price in cents.' })),
                          priceDefinition: Type.Optional(
                            Type.Object(
                              {
                                calculatedSellingPrice: Type.Optional(
                                  Type.Integer({
                                    description:
                                      "Item's calculated unitary selling price in cents.",
                                  }),
                                ),
                                sellingPrices: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Rounding quantity, meaning how many items are rounded to this value.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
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
                                total: Type.Optional(
                                  Type.Integer({
                                    description: 'Total value for all units of the item in cents.',
                                  }),
                                ),
                              },
                              {
                                description: 'Price information for all units of a specific item.',
                              },
                            ),
                          ),
                          priceTags: Type.Optional(
                            Type.Array(
                              Type.Object({
                                identifier: Type.Optional(
                                  Type.String({ description: 'Price tag identifier.' }),
                                ),
                                isPercentual: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicates whether price tag value is applied through a percentage.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Price tag name.' }),
                                ),
                                rawValue: Type.Optional(
                                  Type.Integer({ description: 'Price tag raw value.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({ description: 'Price tag value.' }),
                                ),
                              }),
                              {
                                description:
                                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              },
                            ),
                          ),
                          priceValidUntil: Type.Optional(
                            Type.String({ description: 'Price expiration date and time.' }),
                          ),
                          productCategories: Type.Optional(
                            Type.Object(
                              {
                                '{ID}': Type.Optional(
                                  Type.String({
                                    description:
                                      'Product category corresponding to the ID in the field key.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Object, where each field is an ID from `productCategoryIds`.',
                              },
                            ),
                          ),
                          productCategoryIds: Type.Optional(
                            Type.String({ description: 'Product category IDs.' }),
                          ),
                          productId: Type.Optional(Type.String({ description: 'Product ID.' })),
                          productRefId: Type.Optional(
                            Type.String({ description: 'Product Ref ID.' }),
                          ),
                          quantity: Type.Optional(Type.Integer({ description: 'Quantity.' })),
                          refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                          rewardValue: Type.Optional(
                            Type.Integer({ description: 'Reward value in cents.' }),
                          ),
                          seller: Type.Optional(Type.String({ description: 'Seller.' })),
                          sellerChain: Type.Optional(
                            Type.Array(Type.String({ description: 'Seller.' }), {
                              description:
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                            }),
                          ),
                          sellingPrice: Type.Optional(
                            Type.Integer({
                              description:
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                            }),
                          ),
                          skuName: Type.Optional(Type.String({ description: 'SKU name.' })),
                          tax: Type.Optional(Type.Integer({ description: 'Tax value in cents.' })),
                          uniqueId: Type.Optional(Type.String({ description: 'Unique ID.' })),
                          unitMultiplier: Type.Optional(
                            Type.Integer({ description: 'Unit multiplier.' }),
                          ),
                        }),
                        { description: 'Information on each item in the order.' },
                      ),
                    ),
                    itemsOrdination: Type.Optional(
                      Type.Object(
                        {
                          ascending: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether the ordering is ascending.',
                            }),
                          ),
                          criteria: Type.Optional(
                            Type.String({
                              description: 'Criteria adopted to order the items in the list.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Object containing information about the ordering of items within the `orderForm`.',
                        },
                      ),
                    ),
                    loggedIn: Type.Optional(
                      Type.Boolean({
                        description: 'Indicates whether the user is logged into the store.',
                      }),
                    ),
                    marketingData: Type.Optional(
                      Type.Object(
                        {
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
                          utmMedium: Type.Optional(
                            Type.String({ description: 'UTM medium.', default: 'CPC' }),
                          ),
                          utmSource: Type.Optional(
                            Type.String({ description: 'UTM source.', default: 'Facebook' }),
                          ),
                          utmiCampaign: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_campaign (internal utm).',
                                default: 'utmi_campaign-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          utmiPage: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_page (internal utm).',
                                default: 'utmi_page-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          utmiPart: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_part (internal utm).',
                                default: 'utmi_part-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                        },
                      ),
                    ),
                    messages: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array containing an object for each message generated by our servers while processing the request.',
                      }),
                    ),
                    openTextField: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
                          default: 'open-text-example',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    orderFormId: Type.Optional(
                      Type.String({
                        description: 'ID of the orderForm corresponding to a specific cart.',
                      }),
                    ),
                    paymentData: Type.Optional(
                      Type.Object(
                        {
                          giftCards: Type.Optional(
                            Type.Array(
                              Type.Object({
                                balance: Type.Optional(
                                  Type.Integer({ description: 'Gift card balance in cents.' }),
                                ),
                                id: Type.Optional(Type.String({ description: 'Gift card ID.' })),
                                inUse: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether gift card is in use.',
                                  }),
                                ),
                                isSpecialCard: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether gift card is special.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Gift card name.' }),
                                ),
                                redemptionCode: Type.Optional(
                                  Type.String({ description: 'Gift card redemption code.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({ description: 'Gift card value in cents.' }),
                                ),
                              }),
                              { description: 'Gift card information, if it applies to the order.' },
                            ),
                          ),
                          transactions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                isActive: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether transaction is active.',
                                  }),
                                ),
                                merchantName: Type.Optional(
                                  Type.String({ description: 'Merchant name.' }),
                                ),
                                payments: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      accountId: Type.Optional(
                                        Type.String({ description: 'Account ID.' }),
                                      ),
                                      bin: Type.Optional(Type.String({ description: 'Bin.' })),
                                      installments: Type.Optional(
                                        Type.Integer({ description: 'Number of installments.' }),
                                      ),
                                      paymentSystem: Type.Optional(
                                        Type.String({ description: 'Payment system.' }),
                                      ),
                                      referenceValue: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Value including interest, in case it applies. Displayed in cents.',
                                        }),
                                      ),
                                    }),
                                    { description: 'Information on each payment.' },
                                  ),
                                ),
                                sharedTransaction: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whather transaction is shared.',
                                  }),
                                ),
                                transactionId: Type.Optional(
                                  Type.String({ description: 'Transaction ID.' }),
                                ),
                              }),
                              {
                                description:
                                  'Information on each transaction pertinent to the order.',
                              },
                            ),
                          ),
                        },
                        { description: "Information on the order's payment." },
                      ),
                    ),
                    profileProvider: Type.Optional(
                      Type.String({ description: 'Profile provider.' }),
                    ),
                    ratesAndBenefitsData: Type.Optional(
                      Type.Object(
                        {
                          rateAndBenefitsIdentifiers: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List with rates and benefits identifiers.',
                            }),
                          ),
                          teaser: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List with rates and benefits teasers.',
                            }),
                          ),
                        },
                        {
                          description: 'Information on rates and benefits that apply to the order.',
                        },
                      ),
                    ),
                    salesChannel: Type.Optional(
                      Type.String({
                        description:
                          'Attribute created by the seller, in their VTEX store configuration.',
                      }),
                    ),
                    selectableGifts: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Array containing the data of the item selected as a gift.',
                      }),
                    ),
                    sellers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'Seller ID.' })),
                          logo: Type.Optional(
                            Type.Union([Type.String({ description: 'Seller logo.' }), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String({ description: 'Seller name.' })),
                        }),
                        { description: 'Information on each seller.' },
                      ),
                    ),
                    shippingData: Type.Optional(
                      Type.Object(
                        {
                          address: Type.Optional(
                            Type.Object(
                              {
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement to the shipping address, in case it applies.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
                                ),
                              },
                              { description: 'Address information.' },
                            ),
                          ),
                          availableAddresses: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.String({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
                                ),
                              }),
                              {
                                description:
                                  'Array with information on the available addresses for the order.',
                              },
                            ),
                          ),
                          logisticsInfo: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                deliveryChannels: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      id: Type.Optional(
                                        Type.String({ description: 'Delivery channel ID.' }),
                                      ),
                                    }),
                                    { description: 'List of available delivery channels.' },
                                  ),
                                ),
                                itemId: Type.Optional(Type.String({ description: 'Item ID.' })),
                                itemIndex: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Index corresponding to the position of the object in the `items` array.',
                                  }),
                                ),
                                selectedDeliveryChannel: Type.Optional(
                                  Type.String({
                                    description: 'Delivery channel selected by the customer.',
                                  }),
                                ),
                                selectedSla: Type.Optional(
                                  Type.String({ description: 'SLA selected by the customer.' }),
                                ),
                                shipsTo: Type.Optional(
                                  Type.Array(
                                    Type.String({ description: 'Three letter country code.' }),
                                    {
                                      description:
                                        'List of countries that the item may be shipped to.',
                                    },
                                  ),
                                ),
                                slas: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      deliveryChannel: Type.Optional(
                                        Type.String({ description: 'Delivery channel.' }),
                                      ),
                                      deliveryIds: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            courierId: Type.Optional(
                                              Type.String({ description: 'Courier ID.' }),
                                            ),
                                            courierName: Type.Optional(
                                              Type.String({ description: 'Courier name.' }),
                                            ),
                                            dockId: Type.Optional(
                                              Type.String({ description: 'Warehouse ID.' }),
                                            ),
                                            quantity: Type.Optional(
                                              Type.Integer({ description: 'Quantity.' }),
                                            ),
                                            warehouseId: Type.Optional(
                                              Type.String({ description: 'Warehouse ID.' }),
                                            ),
                                          }),
                                          { description: 'Information on each delivery ID.' },
                                        ),
                                      ),
                                      id: Type.Optional(Type.String({ description: 'SLA ID.' })),
                                      listPrice: Type.Optional(
                                        Type.Integer({ description: 'List price in cents.' }),
                                      ),
                                      lockTTL: Type.Optional(
                                        Type.String({ description: 'Estimate date of delivery.' }),
                                      ),
                                      name: Type.Optional(
                                        Type.String({ description: 'SLA name.' }),
                                      ),
                                      pickupDistance: Type.Optional(
                                        Type.Integer({ description: 'Pickup point distance.' }),
                                      ),
                                      pickupPointId: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Pickup point ID.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      pickupStoreInfo: Type.Optional(
                                        Type.Object(
                                          {
                                            additionalInfo: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Additional information.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            address: Type.Optional(
                                              Type.Union([
                                                Type.Object(
                                                  {
                                                    addressType: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Type of address. For example, `Residential` or `Pickup`.',
                                                      }),
                                                    ),
                                                    city: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'City of the shipping address.',
                                                      }),
                                                    ),
                                                    complement: Type.Optional(
                                                      Type.Union([
                                                        Type.String({
                                                          description:
                                                            'Complement to the shipping address, in case it applies.',
                                                        }),
                                                        Type.Null(),
                                                      ]),
                                                    ),
                                                    country: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Three letter ISO code of the country of the shipping address.',
                                                      }),
                                                    ),
                                                    geoCoordinates: Type.Optional(
                                                      Type.Array(Type.String(), {
                                                        description:
                                                          'Array with two strings with geocoordinates, first latitude, then longitude.',
                                                      }),
                                                    ),
                                                    neighborhood: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Neighborhood of the shipping address.',
                                                      }),
                                                    ),
                                                    number: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Number of the building, house or apartment in the shipping address.',
                                                      }),
                                                    ),
                                                    postalCode: Type.Optional(
                                                      Type.String({ description: 'Postal code.' }),
                                                    ),
                                                    reference: Type.Optional(
                                                      Type.Union([
                                                        Type.String({
                                                          description:
                                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                        }),
                                                        Type.Null(),
                                                      ]),
                                                    ),
                                                    state: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'State of the shipping address.',
                                                      }),
                                                    ),
                                                    street: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Street of the shipping address.',
                                                      }),
                                                    ),
                                                  },
                                                  { description: 'Address information.' },
                                                ),
                                                Type.Null(),
                                              ]),
                                            ),
                                            dockId: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Corresponding dock ID.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            friendlyName: Type.Optional(
                                              Type.Union([
                                                Type.String({ description: 'Friendly name.' }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            isPickupStore: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'Indicates whether it is the pickup store.',
                                              }),
                                            ),
                                          },
                                          { description: 'Information on the pickup store.' },
                                        ),
                                      ),
                                      polygonName: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Polygon name.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      price: Type.Optional(
                                        Type.Integer({ description: 'Price in cents.' }),
                                      ),
                                      shippingEstimate: Type.Optional(
                                        Type.String({
                                          description:
                                            'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                        }),
                                      ),
                                      shippingEstimateDate: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Shipping estimate date.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      tax: Type.Optional(
                                        Type.Integer({ description: 'Tax in cents.' }),
                                      ),
                                      transitTime: Type.Optional(
                                        Type.String({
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
                          selectedAddresses: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.String({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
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
                    storeId: Type.Optional(
                      Type.Union([Type.String({ description: 'ID of the store.' }), Type.Null()]),
                    ),
                    storePreferencesData: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
                        },
                      ),
                    ),
                    subscriptionData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Subscription information.' }),
                        Type.Null(),
                      ]),
                    ),
                    totalizers: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                      }),
                    ),
                    userProfileId: Type.Optional(
                      Type.String({
                        description: 'Unique ID associated with the customer profile.',
                      }),
                    ),
                    userType: Type.Optional(
                      Type.Union([Type.String({ description: 'User type.' }), Type.Null()]),
                    ),
                    value: Type.Optional(
                      Type.Integer({
                        description:
                          'Total value of the order without separating cents. For example, $24.99 is represented as `2499`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Update cart items',
      tags: ['Shopping cart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowedOutdatedData: Type.Optional(Type.Array(Type.Any(), { default: ['paymentData'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orderForm/:orderFormId/items/:itemIndex/price',
    describeRoute({
      deprecated: false,
      description:
        "This request changes the price of an SKU in a cart. You can also perform type of bulk price change with the [Update cart items request](https://developers.vtex.com/vtex-rest-api/reference/shopping-cart#itemsupdate)\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\rYou need to inform which cart you are referring to, by sending its `orderFormId`; and what is the item whose price you want to change, by sending its `itemIndex`.\n\r\n\rYou also need to pass the new price value in the body.\n\r\n\rRemember that, to use this endpoint, the feature of *manual price* must be active. To check if it's active, use the [Get orderForm configuration](https://developers.vtex.com/reference#getorderformconfiguration) endpoint. To make it active, use the [Update orderForm configuration](https://developers.vtex.com/reference#updateorderformconfiguration) endpoint, making the `allowManualPrice` field `true`.\n\r\n\r> Whenever you use this request to change the price of an item, all items in that cart with the same SKU are affected by this change. This applies even to items that share the SKU but have been separated into different objects in the `items` array due to customizations or attachments, for example.",
      operationId: 'PriceChange',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: true,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: null,
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: false,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: {
                  items: [
                    {
                      assemblyOptions: [],
                      detailUrl: '/racao-royal-canin-feline-urinary/p',
                      ean: '123456789',
                      id: '1',
                      imageUrl:
                        'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                      name: 'Ração Royal Canin Feline Urinary 500g',
                      productId: '1',
                      refId: '0001',
                      seller: '1',
                      skuName: 'Ração Royal Canin Feline Urinary 500g',
                    },
                  ],
                },
                items: [
                  {
                    additionalInfo: {
                      brandId: '2000000',
                      brandName: 'Royal Canin',
                      offeringInfo: null,
                      offeringType: null,
                      offeringTypeId: null,
                    },
                    assemblies: [],
                    attachmentOfferings: [],
                    attachments: [],
                    availability: 'available',
                    bundleItems: [],
                    components: [],
                    detailUrl: '/racao-royal-canin-feline-urinary/p',
                    ean: '123456789',
                    id: '1',
                    imageUrl:
                      'http://lojadobreno.vteximg.com.br/arquivos/ids/155450-55-55/Racao-Royal-Canin-Feline-Urinary-SO.jpg?v=637139444438700000',
                    isGift: false,
                    listPrice: 30000,
                    manualPrice: 10000,
                    manufacturerCode: null,
                    measurementUnit: 'un',
                    modalType: null,
                    name: 'Ração Royal Canin Feline Urinary 500g',
                    offerings: [],
                    parentAssemblyBinding: null,
                    parentItemIndex: null,
                    preSaleDate: null,
                    price: 15000,
                    priceTags: [
                      {
                        identifier: null,
                        isPercentual: false,
                        name: 'DISCOUNT@MANUALPRICE',
                        rawValue: -50,
                        value: -5000,
                      },
                    ],
                    priceValidUntil: '2021-02-27T14:59:00.8288784Z',
                    productCategories: { '1': 'Alimentação', '10': 'Ração Seca' },
                    productCategoryIds: '/1/10/',
                    productId: '1',
                    productRefId: '',
                    quantity: 1,
                    refId: '0001',
                    rewardValue: 0,
                    seller: '1',
                    sellerChain: ['1'],
                    sellingPrice: 10000,
                    skuName: 'Ração Royal Canin Feline Urinary 500g',
                    tax: 0,
                    uniqueId: 'E0F2B7AF5CD74D668F1E27537206912C',
                    unitMultiplier: 1,
                  },
                ],
                itemsOrdination: null,
                loggedIn: true,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: 'ede846222cd44046ba6c638442c3505a',
                paymentData: {
                  availableAccounts: [],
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
                              total: 10000,
                              value: 10000,
                            },
                          ],
                          total: 10000,
                          value: 10000,
                        },
                        {
                          count: 2,
                          hasInterestRate: false,
                          interestRate: 0,
                          sellerMerchantInstallments: [
                            {
                              count: 2,
                              hasInterestRate: false,
                              id: 'LOJADOBRENO',
                              interestRate: 0,
                              total: 10000,
                              value: 5000,
                            },
                          ],
                          total: 10000,
                          value: 5000,
                        },
                      ],
                      paymentGroupName: null,
                      paymentName: null,
                      paymentSystem: '2',
                      value: 10000,
                    },
                  ],
                  paymentSystems: [
                    {
                      availablePayments: null,
                      description: null,
                      dueDate: '2020-03-05T16:42:31.7836281Z',
                      groupName: 'creditCardPaymentGroup',
                      id: 2,
                      isCustom: false,
                      name: 'Visa',
                      requiresAuthentication: false,
                      requiresDocument: false,
                      stringId: '2',
                      template: 'creditCardPaymentGroup-template',
                      validator: {
                        cardCodeMask: '999',
                        cardCodeRegex: '^[0-9]{3}$',
                        mask: '9999 9999 9999 9999',
                        regex: '^4[0-9]{15}$',
                        useBillingAddress: true,
                        useCardHolderName: true,
                        useCvv: true,
                        useExpirationDate: true,
                        weights: [2, 1, 2, 1, 2],
                      },
                    },
                  ],
                  payments: [],
                },
                ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                salesChannel: '1',
                selectableGifts: [],
                sellers: [{ id: '1', logo: '', name: 'lojadobreno' }],
                shippingData: {
                  address: null,
                  availableAddresses: [],
                  logisticsInfo: [
                    {
                      addressId: null,
                      deliveryChannels: [{ id: 'pickup-in-point' }, { id: 'delivery' }],
                      itemId: '1',
                      itemIndex: 0,
                      selectedDeliveryChannel: 'delivery',
                      selectedSla: null,
                      shipsTo: ['BRA'],
                      slas: [],
                    },
                  ],
                  pickupPoints: [],
                  selectedAddresses: [],
                },
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [
                  { id: 'Items', name: 'Total dos Itens', value: 15000 },
                  { id: 'Discounts', name: 'Total dos Descontos', value: -5000 },
                ],
                userProfileId: null,
                userType: null,
                value: 10000,
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Change price',
      tags: ['Shopping cart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
          itemIndex: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PriceChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/messages/clear',
    describeRoute({
      deprecated: false,
      description:
        'This request removes all messages from the `messages` field of the orderForm , leaving it empty.\r\n\r\nYou must send an empty JSON in the body of the request.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\n**Important**: **Request Body** must always be sent with empty value "{ }" in this endpoint.',
      operationId: 'ClearorderFormMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    allowManualPrice: false,
                    availableAccounts: [],
                    availableAddresses: [
                      {
                        addressId: '666c2e830bd9474ab6f6cc53fb6dd2d2',
                        addressType: 'residential',
                        city: 'Brasília',
                        complement: '15º andar',
                        country: 'BRA',
                        geoCoordinates: [-47.924747467041016, -15.832582473754883],
                        isDisposable: true,
                        neighborhood: 'Copacabana',
                        number: '123',
                        postalCode: '70386000',
                        receiverName: 'Clark Kent',
                        reference: null,
                        state: 'DF',
                        street: 'Rua da minha casa',
                      },
                    ],
                    canEditData: true,
                    clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: false },
                    clientProfileData: {
                      corporateDocument: null,
                      corporateName: null,
                      corporatePhone: null,
                      customerClass: null,
                      document: '12345678900',
                      documentType: 'cpf',
                      email: 'clark.kent@example.com',
                      firstName: 'Clark',
                      isCorporate: false,
                      lastName: 'Kent',
                      phone: '+5521998765432',
                      profileCompleteOnLoading: false,
                      profileErrorOnLoading: null,
                      stateInscription: null,
                      tradeName: null,
                    },
                    commercialConditionData: null,
                    customData: null,
                    giftRegistryData: null,
                    hooksData: null,
                    ignoreProfileData: false,
                    invoiceData: null,
                    isCheckedIn: false,
                    itemMetadata: {
                      items: [
                        {
                          assemblyOptions: [],
                          detailUrl: '/chopp-brahma-claro-30l/p',
                          ean: null,
                          id: '2',
                          imageUrl:
                            'http://mystore.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                          name: 'Chopp Brahma Claro 30L',
                          productId: '2',
                          refId: 'CBC30L',
                          seller: '1',
                          skuName: 'Chopp Brahma Claro 30L',
                        },
                      ],
                    },
                    items: [
                      {
                        additionalInfo: {
                          brandId: '2000000',
                          brandName: 'Brahma',
                          dimension: null,
                          offeringInfo: null,
                          offeringType: null,
                          offeringTypeId: null,
                        },
                        assemblies: [],
                        attachmentOfferings: [],
                        attachments: [],
                        availability: 'available',
                        bundleItems: [],
                        components: [],
                        detailUrl: '/chopp-brahma-claro-30l/p',
                        ean: null,
                        id: '2',
                        imageUrl:
                          'http://mystore.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                        isGift: false,
                        listPrice: 49900,
                        manualPrice: null,
                        manualPriceAppliedBy: null,
                        manufacturerCode: null,
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Chopp Brahma Claro 30L',
                        offerings: [],
                        parentAssemblyBinding: null,
                        parentItemIndex: null,
                        preSaleDate: null,
                        price: 32890,
                        priceDefinition: {
                          calculatedSellingPrice: 32890,
                          sellingPrices: [{ quantity: 1, value: 32890 }],
                          total: 32890,
                        },
                        priceTags: [],
                        priceValidUntil: '2022-07-13T18:30:46Z',
                        productCategories: { '1': 'Bebidas' },
                        productCategoryIds: '/1/',
                        productId: '2',
                        productRefId: '',
                        quantity: 1,
                        refId: 'CBC30L',
                        rewardValue: 0,
                        seller: '1',
                        sellerChain: ['1'],
                        sellingPrice: 32890,
                        skuName: 'Chopp Brahma Claro 30L',
                        tax: 0,
                        uniqueId: '9D6E447B3FF64CEDA33B17C01379C119',
                        unitMultiplier: 1,
                      },
                    ],
                    itemsOrdination: { ascending: true, criteria: 'NAME' },
                    loggedIn: false,
                    marketingData: {
                      coupon: 'free-shipping',
                      utmCampaign: 'Black friday',
                      utmMedium: 'CPC',
                      utmSource: 'app',
                      utmiCampaign: null,
                      utmiPart: null,
                      utmipage: null,
                    },
                    messages: [],
                    openTextField: null,
                    orderFormId: 'ede846222cd44046ba6c638442c3505a',
                    paymentData: {
                      giftCards: [],
                      transactions: [
                        {
                          isActive: true,
                          merchantName: 'MYSTORE',
                          payments: [],
                          sharedTransaction: false,
                          transactionId: '296D6D245C17437E823EB77E403FC88D',
                        },
                      ],
                    },
                    profileProvider: 'VTEX',
                    ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                    salesChannel: '1',
                    selectableGifts: [],
                    sellers: [{ id: '1', logo: '', name: 'lojadobreno' }],
                    shippingData: {
                      address: {
                        addressId: 'teste',
                        addressType: 'residential',
                        city: 'Brasília',
                        complement: '15º andar',
                        country: 'BRA',
                        geoCoordinates: [-47.924747467041016, -15.832582473754883],
                        isDisposable: true,
                        neighborhood: 'Copacabana',
                        number: '123',
                        postalCode: '70386000',
                        receiverName: 'Clark Kent',
                        reference: null,
                        state: 'DF',
                        street: 'Rua da minha casa',
                      },
                      availableAddresses: [
                        {
                          addressId: 'teste',
                          addressType: 'residential',
                          city: 'Rio de Janeiro',
                          complement: '15º andar',
                          country: 'BRA',
                          geoCoordinates: [-47.924747467041016, -15.832582473754883],
                          isDisposable: true,
                          neighborhood: 'Copacabana',
                          number: '123',
                          postalCode: '12345000',
                          receiverName: 'Clark Kent',
                          reference: null,
                          state: 'RJ',
                          street: 'Rua da minha casa',
                        },
                      ],
                      logisticsInfo: [
                        {
                          addressId: 'teste',
                          deliveryChannels: [{ id: 'delivery' }, { id: 'pickup-in-point' }],
                          itemId: '2',
                          itemIndex: 0,
                          selectedDeliveryChannel: 'delivery',
                          selectedSla: 'Normal',
                          shipsTo: ['BRA', 'COL', 'USA'],
                          slas: [
                            {
                              availableDeliveryWindows: [],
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
                              deliveryWindow: null,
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
                      pickupPoints: [],
                      selectedAddresses: [
                        {
                          addressId: 'teste',
                          addressType: 'residential',
                          city: 'Rio de Janeiro',
                          complement: '15º andar',
                          country: 'BRA',
                          geoCoordinates: [-47.924747467041016, -15.832582473754883],
                          isDisposable: true,
                          neighborhood: 'Copacabana',
                          number: '123',
                          postalCode: '12345000',
                          receiverName: 'Clark Kent',
                          reference: null,
                          state: 'RJ',
                          street: 'Rua da minha casa',
                        },
                      ],
                    },
                    storeId: null,
                    storePreferencesData: {},
                    subscriptionData: null,
                    totalizers: [{ id: 'Items', name: 'Total Items', value: 32890 }],
                    userProfileId: 'fb542e51-5488-4c34-8d17-ed8fcf597a94',
                    userType: null,
                    value: 34390,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    allowManualPrice: Type.Optional(
                      Type.Boolean({ description: 'Permission to modify item price manually.' }),
                    ),
                    availableAccounts: Type.Optional(
                      Type.Array(Type.String(), { description: 'Available accounts.' }),
                    ),
                    availableAddresses: Type.Optional(
                      Type.Array(
                        Type.Object({
                          addressId: Type.Optional(Type.String({ description: 'Address ID.' })),
                          addressType: Type.Optional(Type.String({ description: 'Address type.' })),
                          city: Type.Optional(Type.String({ description: 'City of the address.' })),
                          complement: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Complement to the address.' }),
                              Type.Null(),
                            ]),
                          ),
                          country: Type.Optional(
                            Type.String({
                              description: 'Country of the address. ISO three-letter code.',
                            }),
                          ),
                          geoCoordinates: Type.Optional(
                            Type.Array(Type.Number(), {
                              description:
                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                            }),
                          ),
                          isDisposable: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether address is disposable.',
                            }),
                          ),
                          neighborhood: Type.Optional(
                            Type.String({ description: 'Neighborhood of the address.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Number of the address.' }),
                          ),
                          receiverName: Type.Optional(
                            Type.String({ description: 'Name of the receiver.' }),
                          ),
                          reference: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Reference that may help in the location of the address.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          state: Type.Optional(
                            Type.String({ description: 'State of the address.' }),
                          ),
                          street: Type.Optional(
                            Type.String({ description: 'Street of the address.' }),
                          ),
                        }),
                        { description: 'Information on each available address.' },
                      ),
                    ),
                    canEditData: Type.Optional(
                      Type.Boolean({ description: 'Data can be edited.' }),
                    ),
                    clientPreferencesData: Type.Optional(
                      Type.Object(
                        {
                          locale: Type.Optional(
                            Type.String({
                              description: "Client's locale. Examples: `pt-BR` and `en-US`.",
                            }),
                          ),
                          optinNewsLetter: Type.Optional(
                            Type.Boolean({
                              description:
                                '`true` if the client opted to receive newsletter from the store.',
                              default: false,
                            }),
                          ),
                        },
                        {
                          description:
                            'Object containing preferences from the client who placed the order.',
                        },
                      ),
                    ),
                    clientProfileData: Type.Optional(
                      Type.Object(
                        {
                          corporateDocument: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Corporate document, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          corporateName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Company name, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          corporatePhone: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Corporate phone number, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          customerClass: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Customer class.' }),
                              Type.Null(),
                            ]),
                          ),
                          document: Type.Optional(
                            Type.String({ description: 'Document informed by the customer.' }),
                          ),
                          documentType: Type.Optional(
                            Type.String({
                              description: 'Type of the document informed by the customer.',
                            }),
                          ),
                          email: Type.Optional(Type.String({ description: 'Email address.' })),
                          firstName: Type.Optional(Type.String({ description: 'First name.' })),
                          isCorporate: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether the customer is a legal entity.',
                            }),
                          ),
                          lastName: Type.Optional(Type.String({ description: 'Last name.' })),
                          phone: Type.Optional(Type.String({ description: 'Phone number.' })),
                          profileCompleteOnLoading: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether profile is complete on loading.',
                            }),
                          ),
                          profileErrorOnLoading: Type.Optional(
                            Type.Union([
                              Type.Boolean({
                                description: 'Indicates whether profile presents error on loading.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          stateInscription: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'State inscription, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          tradeName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Trade name, if the customer is a legal entity.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        { description: "Customer's profile information." },
                      ),
                    ),
                    commercialConditionData: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          { description: 'Object containing commercial condition information.' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    customData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Customer additional information.' }),
                        Type.Null(),
                      ]),
                    ),
                    giftRegistryData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Gift registry list information.' }),
                        Type.Null(),
                      ]),
                    ),
                    hooksData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Hooks information.' }),
                        Type.Null(),
                      ]),
                    ),
                    ignoreProfileData: Type.Optional(
                      Type.Boolean({ description: 'Ignore customer profile data.' }),
                    ),
                    invoiceData: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              "Object containing information pertinent to the order's invoice.",
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    isCheckedIn: Type.Optional(
                      Type.Boolean({ description: 'Indicates whether order is checked in.' }),
                    ),
                    itemMetadata: Type.Optional(
                      Type.Object(
                        {
                          items: Type.Optional(
                            Type.Array(
                              Type.Object({
                                detailUrl: Type.Optional(
                                  Type.String({ description: 'Detail URL.' }),
                                ),
                                ean: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'European Article Number.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                id: Type.Optional(Type.String({ description: 'Item ID.' })),
                                imageUrl: Type.Optional(Type.String({ description: 'Image URL.' })),
                                name: Type.Optional(Type.String({ description: 'Product name.' })),
                                productId: Type.Optional(
                                  Type.String({ description: 'Product ID.' }),
                                ),
                                refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                                seller: Type.Optional(Type.String({ description: 'Seller.' })),
                                skuName: Type.Optional(Type.String({ description: 'SKU name.' })),
                              }),
                              {
                                description:
                                  'List of objects containing metadata on each item in the order.',
                              },
                            ),
                          ),
                        },
                        { description: 'Item metadata.' },
                      ),
                    ),
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          additionalInfo: Type.Optional(
                            Type.Object(
                              {
                                brandId: Type.Optional(Type.String({ description: 'Brand ID.' })),
                                brandName: Type.Optional(
                                  Type.String({ description: 'Brand name.' }),
                                ),
                                dimension: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Dimension.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringInfo: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering information.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringType: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering type.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                offeringTypeId: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Offering type ID.' }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'Additional information.' },
                            ),
                          ),
                          attachments: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array containing information on attachments.',
                            }),
                          ),
                          availability: Type.Optional(
                            Type.String({ description: 'Availability.' }),
                          ),
                          bundleItems: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.Integer({ description: 'Service identifier.' }),
                                ),
                                name: Type.Optional(Type.String({ description: 'Service name.' })),
                                price: Type.Optional(
                                  Type.Integer({ description: 'Service price in cents.' }),
                                ),
                                type: Type.Optional(Type.String({ description: 'Service type.' })),
                              }),
                              {
                                description:
                                  'Information on services sold along with the SKU. Example: a gift package.',
                              },
                            ),
                          ),
                          detailUrl: Type.Optional(Type.String({ description: 'Detail URL.' })),
                          ean: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'European Article Number.' }),
                              Type.Null(),
                            ]),
                          ),
                          id: Type.Optional(Type.String({ description: 'ID of the item.' })),
                          imageUrl: Type.Optional(Type.String({ description: 'Image URL.' })),
                          isGift: Type.Optional(
                            Type.Boolean({ description: 'Indicates whether item is a gift.' }),
                          ),
                          listPrice: Type.Optional(
                            Type.Integer({ description: 'List price in cents.' }),
                          ),
                          manualPrice: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'Manual price in cents.' }),
                              Type.Null(),
                            ]),
                          ),
                          manualPriceAppliedBy: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'User that applied the manual price, if that is the case.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          manufacturerCode: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Manufacturer code.' }),
                              Type.Null(),
                            ]),
                          ),
                          measurementUnit: Type.Optional(
                            Type.String({ description: 'Measurement unit.' }),
                          ),
                          modalType: Type.Optional(
                            Type.Union([Type.String({ description: 'Modal type.' }), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String({ description: 'Product name.' })),
                          parentAssemblyBinding: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Parent assembly binding.' }),
                              Type.Null(),
                            ]),
                          ),
                          parentItemIndex: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'Parent item index.' }),
                              Type.Null(),
                            ]),
                          ),
                          preSaleDate: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Presale date.' }),
                              Type.Null(),
                            ]),
                          ),
                          price: Type.Optional(Type.Integer({ description: 'Price in cents.' })),
                          priceDefinition: Type.Optional(
                            Type.Object(
                              {
                                calculatedSellingPrice: Type.Optional(
                                  Type.Integer({
                                    description:
                                      "Item's calculated unitary selling price in cents.",
                                  }),
                                ),
                                sellingPrices: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Rounding quantity, meaning how many items are rounded to this value.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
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
                                total: Type.Optional(
                                  Type.Integer({
                                    description: 'Total value for all units of the item in cents.',
                                  }),
                                ),
                              },
                              {
                                description: 'Price information for all units of a specific item.',
                              },
                            ),
                          ),
                          priceTags: Type.Optional(
                            Type.Array(
                              Type.Object({
                                identifier: Type.Optional(
                                  Type.String({ description: 'Price tag identifier.' }),
                                ),
                                isPercentual: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicates whether price tag value is applied through a percentage.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Price tag name.' }),
                                ),
                                rawValue: Type.Optional(
                                  Type.Integer({ description: 'Price tag raw value.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({ description: 'Price tag value.' }),
                                ),
                              }),
                              {
                                description:
                                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              },
                            ),
                          ),
                          priceValidUntil: Type.Optional(
                            Type.String({ description: 'Price expiration date and time.' }),
                          ),
                          productCategories: Type.Optional(
                            Type.Object(
                              {
                                '{ID}': Type.Optional(
                                  Type.String({
                                    description:
                                      'Product category corresponding to the ID in the field key.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Object, where each field is an ID from `productCategoryIds`.',
                              },
                            ),
                          ),
                          productCategoryIds: Type.Optional(
                            Type.String({ description: 'Product category IDs.' }),
                          ),
                          productId: Type.Optional(Type.String({ description: 'Product ID.' })),
                          productRefId: Type.Optional(
                            Type.String({ description: 'Product Ref ID.' }),
                          ),
                          quantity: Type.Optional(Type.Integer({ description: 'Quantity.' })),
                          refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                          rewardValue: Type.Optional(
                            Type.Integer({ description: 'Reward value in cents.' }),
                          ),
                          seller: Type.Optional(Type.String({ description: 'Seller.' })),
                          sellerChain: Type.Optional(
                            Type.Array(Type.String({ description: 'Seller.' }), {
                              description:
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                            }),
                          ),
                          sellingPrice: Type.Optional(
                            Type.Integer({
                              description:
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                            }),
                          ),
                          skuName: Type.Optional(Type.String({ description: 'SKU name.' })),
                          tax: Type.Optional(Type.Integer({ description: 'Tax value in cents.' })),
                          uniqueId: Type.Optional(Type.String({ description: 'Unique ID.' })),
                          unitMultiplier: Type.Optional(
                            Type.Integer({ description: 'Unit multiplier.' }),
                          ),
                        }),
                        { description: 'Information on each item in the order.' },
                      ),
                    ),
                    itemsOrdination: Type.Optional(
                      Type.Object(
                        {
                          ascending: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether the ordering is ascending.',
                            }),
                          ),
                          criteria: Type.Optional(
                            Type.String({
                              description: 'Criteria adopted to order the items in the list.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Object containing information about the ordering of items within the orderForm.',
                        },
                      ),
                    ),
                    loggedIn: Type.Optional(
                      Type.Boolean({
                        description: 'Indicates whether the user is logged into the store.',
                      }),
                    ),
                    marketingData: Type.Optional(
                      Type.Object(
                        {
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
                          utmMedium: Type.Optional(
                            Type.String({ description: 'UTM medium.', default: 'CPC' }),
                          ),
                          utmSource: Type.Optional(
                            Type.String({ description: 'UTM source.', default: 'Facebook' }),
                          ),
                          utmiCampaign: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_campaign (internal utm).',
                                default: 'utmi_campaign-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          utmiPage: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_page (internal utm)',
                                default: 'utmi_page-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          utmiPart: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'utmi_part (internal utm).',
                                default: 'utmi_part-example',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        {
                          description:
                            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                        },
                      ),
                    ),
                    messages: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array containing an object for each message generated by our servers while processing the request.',
                      }),
                    ),
                    openTextField: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
                          default: 'open-text-example',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    orderFormId: Type.Optional(
                      Type.String({
                        description: 'ID of the orderForm corresponding to a specific cart.',
                      }),
                    ),
                    paymentData: Type.Optional(
                      Type.Object(
                        {
                          giftCards: Type.Optional(
                            Type.Array(
                              Type.Object({
                                balance: Type.Optional(
                                  Type.Integer({ description: 'Gift card balance in cents.' }),
                                ),
                                id: Type.Optional(Type.String({ description: 'Gift card ID.' })),
                                inUse: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether gift card is in use.',
                                  }),
                                ),
                                isSpecialCard: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether gift card is special.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Gift card name.' }),
                                ),
                                redemptionCode: Type.Optional(
                                  Type.String({ description: 'Gift card redemption code.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({ description: 'Gift card value in cents.' }),
                                ),
                              }),
                              { description: 'Gift card information, if it applies to the order.' },
                            ),
                          ),
                          transactions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                isActive: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether transaction is active.',
                                  }),
                                ),
                                merchantName: Type.Optional(
                                  Type.String({ description: 'Merchant name.' }),
                                ),
                                payments: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      accountId: Type.Optional(
                                        Type.String({ description: 'Account ID.' }),
                                      ),
                                      bin: Type.Optional(Type.String({ description: 'Bin.' })),
                                      installments: Type.Optional(
                                        Type.Integer({ description: 'Number of installments.' }),
                                      ),
                                      paymentSystem: Type.Optional(
                                        Type.String({ description: 'Payment system.' }),
                                      ),
                                      referenceValue: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Value including interest, in case it applies. Displayed in cents.',
                                        }),
                                      ),
                                    }),
                                    { description: 'Information on each payment.' },
                                  ),
                                ),
                                sharedTransaction: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whather transaction is shared.',
                                  }),
                                ),
                                transactionId: Type.Optional(
                                  Type.String({ description: 'Transaction ID.' }),
                                ),
                              }),
                              {
                                description:
                                  'Information on each transaction pertinent to the order.',
                              },
                            ),
                          ),
                        },
                        { description: "Information on the order's payment." },
                      ),
                    ),
                    profileProvider: Type.Optional(
                      Type.String({ description: 'Profile provider.' }),
                    ),
                    ratesAndBenefitsData: Type.Optional(
                      Type.Object(
                        {
                          rateAndBenefitsIdentifiers: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List with rates and benefits identifiers.',
                            }),
                          ),
                          teaser: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'List with rates and benefits teasers.',
                            }),
                          ),
                        },
                        {
                          description: 'Information on rates and benefits that apply to the order.',
                        },
                      ),
                    ),
                    salesChannel: Type.Optional(
                      Type.String({
                        description:
                          'Attribute created by the seller, in their VTEX store configuration.',
                      }),
                    ),
                    selectableGifts: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Array containing the data of the item selected as a gift.',
                      }),
                    ),
                    sellers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'Seller ID.' })),
                          logo: Type.Optional(
                            Type.Union([Type.String({ description: 'Seller logo.' }), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String({ description: 'Seller name.' })),
                        }),
                        { description: 'Information on each seller.' },
                      ),
                    ),
                    shippingData: Type.Optional(
                      Type.Object(
                        {
                          address: Type.Optional(
                            Type.Object(
                              {
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement to the shipping address, in case it applies.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.Number(), {
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
                                ),
                              },
                              { description: 'Address information.' },
                            ),
                          ),
                          availableAddresses: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.String({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.Number(), {
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
                                ),
                              }),
                              {
                                description:
                                  'Array with information on the available addresses for the order.',
                              },
                            ),
                          ),
                          logisticsInfo: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                deliveryChannels: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      id: Type.Optional(
                                        Type.String({ description: 'Delivery channel ID.' }),
                                      ),
                                    }),
                                    { description: 'List of available delivery channels.' },
                                  ),
                                ),
                                itemId: Type.Optional(Type.String({ description: 'Item ID.' })),
                                itemIndex: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Index corresponding to the position of the object in the `items` array.',
                                  }),
                                ),
                                selectedDeliveryChannel: Type.Optional(
                                  Type.String({
                                    description: 'Delivery channel selected by the customer.',
                                  }),
                                ),
                                selectedSla: Type.Optional(
                                  Type.String({ description: 'SLA selected by the customer.' }),
                                ),
                                shipsTo: Type.Optional(
                                  Type.Array(
                                    Type.String({ description: 'Three letter country code.' }),
                                    {
                                      description:
                                        'List of countries that the item may be shipped to.',
                                    },
                                  ),
                                ),
                                slas: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      deliveryChannel: Type.Optional(
                                        Type.String({ description: 'Delivery channel.' }),
                                      ),
                                      deliveryIds: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            courierId: Type.Optional(
                                              Type.String({ description: 'Courier ID.' }),
                                            ),
                                            courierName: Type.Optional(
                                              Type.String({ description: 'Courier name.' }),
                                            ),
                                            dockId: Type.Optional(
                                              Type.String({ description: 'Warehouse ID.' }),
                                            ),
                                            quantity: Type.Optional(
                                              Type.Integer({ description: 'Quantity.' }),
                                            ),
                                            warehouseId: Type.Optional(
                                              Type.String({ description: 'Warehouse ID.' }),
                                            ),
                                          }),
                                          { description: 'Information on each delivery ID.' },
                                        ),
                                      ),
                                      id: Type.Optional(Type.String({ description: 'SLA ID.' })),
                                      listPrice: Type.Optional(
                                        Type.Integer({ description: 'List price in cents.' }),
                                      ),
                                      lockTTL: Type.Optional(
                                        Type.String({ description: 'Estimate date of delivery.' }),
                                      ),
                                      name: Type.Optional(
                                        Type.String({ description: 'SLA name.' }),
                                      ),
                                      pickupDistance: Type.Optional(
                                        Type.Integer({ description: 'Pickup point distance.' }),
                                      ),
                                      pickupPointId: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Pickup point ID.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      pickupStoreInfo: Type.Optional(
                                        Type.Object(
                                          {
                                            additionalInfo: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Additional information.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            address: Type.Optional(
                                              Type.Union([
                                                Type.Object(
                                                  {
                                                    addressType: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Type of address. For example, `Residential` or `Pickup`.',
                                                      }),
                                                    ),
                                                    city: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'City of the shipping address.',
                                                      }),
                                                    ),
                                                    complement: Type.Optional(
                                                      Type.Union([
                                                        Type.String({
                                                          description:
                                                            'Complement to the shipping address, in case it applies.',
                                                        }),
                                                        Type.Null(),
                                                      ]),
                                                    ),
                                                    country: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Three letter ISO code of the country of the shipping address.',
                                                      }),
                                                    ),
                                                    geoCoordinates: Type.Optional(
                                                      Type.Array(Type.Number(), {
                                                        description:
                                                          'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                                      }),
                                                    ),
                                                    neighborhood: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Neighborhood of the shipping address.',
                                                      }),
                                                    ),
                                                    number: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Number of the building, house or apartment in the shipping address.',
                                                      }),
                                                    ),
                                                    postalCode: Type.Optional(
                                                      Type.String({ description: 'Postal code.' }),
                                                    ),
                                                    reference: Type.Optional(
                                                      Type.Union([
                                                        Type.String({
                                                          description:
                                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                        }),
                                                        Type.Null(),
                                                      ]),
                                                    ),
                                                    state: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'State of the shipping address.',
                                                      }),
                                                    ),
                                                    street: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Street of the shipping address.',
                                                      }),
                                                    ),
                                                  },
                                                  { description: 'Address information.' },
                                                ),
                                                Type.Null(),
                                              ]),
                                            ),
                                            dockId: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Corresponding dock ID.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            friendlyName: Type.Optional(
                                              Type.Union([
                                                Type.String({ description: 'Friendly name.' }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            isPickupStore: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'Indicates whether it is the pickup store.',
                                              }),
                                            ),
                                          },
                                          { description: 'Information on the pickup store.' },
                                        ),
                                      ),
                                      polygonName: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Polygon name.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      price: Type.Optional(
                                        Type.Integer({ description: 'Price in cents.' }),
                                      ),
                                      shippingEstimate: Type.Optional(
                                        Type.String({
                                          description:
                                            'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                                        }),
                                      ),
                                      shippingEstimateDate: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Shipping estimate date.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      tax: Type.Optional(
                                        Type.Integer({ description: 'Tax in cents.' }),
                                      ),
                                      transitTime: Type.Optional(
                                        Type.String({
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
                          selectedAddresses: Type.Optional(
                            Type.Array(
                              Type.Object({
                                addressId: Type.Optional(
                                  Type.String({ description: 'Address ID.' }),
                                ),
                                addressType: Type.Optional(
                                  Type.String({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  }),
                                ),
                                city: Type.Optional(
                                  Type.String({ description: 'City of the shipping address.' }),
                                ),
                                complement: Type.Optional(
                                  Type.String({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.String({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  }),
                                ),
                                geoCoordinates: Type.Optional(
                                  Type.Array(Type.Number(), {
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  }),
                                ),
                                isDisposable: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether address is disposable.',
                                  }),
                                ),
                                neighborhood: Type.Optional(
                                  Type.String({
                                    description: 'Neighborhood of the shipping address.',
                                  }),
                                ),
                                number: Type.Optional(
                                  Type.String({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  }),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({ description: 'Postal code.' }),
                                ),
                                receiverName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Name of the person who is going to receive the order.',
                                  }),
                                ),
                                reference: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                state: Type.Optional(
                                  Type.String({ description: 'State of the shipping address.' }),
                                ),
                                street: Type.Optional(
                                  Type.String({ description: 'Street of the shipping address.' }),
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
                    storeId: Type.Optional(
                      Type.Union([Type.String({ description: 'ID of the store.' }), Type.Null()]),
                    ),
                    storePreferencesData: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            "Object containing data from the store's configuration (stored in VTEX's License Manager).",
                        },
                      ),
                    ),
                    subscriptionData: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Subscription information.' }),
                        Type.Null(),
                      ]),
                    ),
                    totalizers: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                      }),
                    ),
                    userProfileId: Type.Optional(
                      Type.String({
                        description: 'Unique ID associated with the customer profile.',
                      }),
                    ),
                    userType: Type.Optional(
                      Type.Union([Type.String({ description: 'User type.' }), Type.Null()]),
                    ),
                    value: Type.Optional(
                      Type.Integer({
                        description:
                          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                      }),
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
      security: [],
      summary: 'Clear orderForm messages',
      tags: ['Configuration'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Optional(Type.Object({}, { description: 'This object must be empty.', default: {} })),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/checkout/pub/orderForm/:orderFormId/profile',
    describeRoute({
      deprecated: false,
      description:
        'When a shopper provides an email address at Checkout, the platform tries to retrieve existing profile information for that email and add it to the shopping cart information. Use this request if you want to change this behavior for a given cart, meaning profile information will not be included in the order automattically.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\nNote that this request will only work if you have not sent the `clientProfileData` to the cart yet. Sending it to a cart that already has a `clientProfileData` should return a status `403 Forbidden` error, with an `Access denied` message.',
      operationId: 'IgnoreProfileData',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: false,
                canEditData: true,
                checkedInPickupPointId: null,
                clientPreferencesData: { locale: 'pt-BR', optinNewsLetter: null },
                clientProfileData: {
                  corporateDocument: null,
                  corporateName: null,
                  corporatePhone: null,
                  customerClass: null,
                  document: null,
                  documentType: null,
                  email: null,
                  firstName: null,
                  isCorporate: false,
                  lastName: null,
                  phone: null,
                  profileCompleteOnLoading: null,
                  profileErrorOnLoading: null,
                  stateInscription: null,
                  tradeName: null,
                },
                commercialConditionData: null,
                customData: null,
                giftRegistryData: null,
                hooksData: null,
                ignoreProfileData: true,
                invoiceData: null,
                isCheckedIn: false,
                itemMetadata: null,
                items: [],
                itemsOrdination: null,
                loggedIn: true,
                marketingData: null,
                messages: [],
                openTextField: null,
                orderFormId: '68b287ae65534704b1a1e42e47c82abc',
                paymentData: {
                  availableAccounts: [],
                  availableTokens: [],
                  giftCardMessages: [],
                  giftCards: [],
                  installmentOptions: [],
                  paymentSystems: [],
                  payments: [],
                  updateStatus: 'updated',
                },
                ratesAndBenefitsData: null,
                salesChannel: '1',
                selectableGifts: [],
                sellers: [],
                shippingData: null,
                storeId: null,
                storePreferencesData: {
                  countryCode: 'BRA',
                  currencyCode: 'BRL',
                  currencyFormatInfo: {
                    currencyDecimalDigits: 2,
                    currencyDecimalSeparator: ',',
                    currencyGroupSeparator: '.',
                    currencyGroupSize: 3,
                    startsWithCurrencySymbol: true,
                  },
                  currencyLocale: 1046,
                  currencySymbol: 'R$',
                  saveUserData: true,
                  timeZone: 'E. South America Standard Time',
                },
                subscriptionData: null,
                totalizers: [],
                userProfileId: null,
                userType: null,
                value: 0,
              },
            },
          },
          description: '',
          headers: {},
        },
      },
      security: [],
      summary: 'Ignore profile data',
      tags: ['Shopping cart'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ignoreProfileData: Type.Optional(
            Type.Boolean({
              description: 'Indicates whether profile data should be ignored.',
              default: false,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForm/:orderFormId/transaction',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint places an order from an existing `orderForm` object, meaning an existing cart.\n\r\n\rAfter the creation of an order with this request, you have five minutes to send payment information and then request payment processing.',
      operationId: 'PlaceOrderFromExistingOrderForm',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                orderForm: null,
                orders: [
                  {
                    changeData: null,
                    clientPreferencesData: {
                      attachmentId: 'clientPreferencesData',
                      locale: 'pt-BR',
                      optinNewsLetter: true,
                    },
                    clientProfileData: {
                      attachmentId: 'clientProfileData',
                      corporateDocument: null,
                      corporateName: null,
                      corporatePhone: null,
                      document: '71279846675',
                      documentType: 'cpf',
                      email: 'marcelo@vtex.com.br',
                      firstName: 'Marcelo',
                      isCorporate: false,
                      lastName: 'Couto',
                      phone: '1234567890',
                      profileCompleteOnLoading: null,
                      profileErrorOnLoading: null,
                      stateInscription: null,
                      tradeName: null,
                    },
                    creationDate: '2017-02-16T23:42:43.9605088Z',
                    followUpEmail: 'f1e7309d88dd4633825ce183d52a50a6@ct.vtex.com.br',
                    giftRegistryData: null,
                    hostName: 'ambienteqa',
                    isCheckedIn: false,
                    isCompleted: false,
                    items: [
                      {
                        additionalInfo: {
                          brandId: '1',
                          brandName: 'Marca Um',
                          offeringInfo: null,
                          offeringType: null,
                          offeringTypeId: null,
                        },
                        attachmentOfferings: [],
                        attachments: [],
                        availability: 'available',
                        bundleItems: [],
                        components: [],
                        defaultPicker: null,
                        detailUrl: '/produto-selecao-sku-lista/p',
                        ean: null,
                        handlerSequence: 0,
                        handling: false,
                        id: '2000016',
                        imageUrl:
                          'http://store.vteximg.com.br/arquivos/ids/168463-55-55/imagem-modo-lista.png',
                        isGift: false,
                        itemAttachment: { content: {}, name: null },
                        listPrice: 15000,
                        manualPrice: null,
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Produto Seleção SKU - Lista 35 - Preto',
                        offerings: [],
                        preSaleDate: null,
                        price: 15000,
                        priceTags: [],
                        priceValidUntil: '2018-02-16T23:42:44.5467295Z',
                        productCategories: { '12': 'Departamento 5', '28': 'Categoria 5-3' },
                        productCategoryIds: '/12/28/',
                        productId: '2000002',
                        quantity: 1,
                        refId: '35-Preto',
                        rewardValue: 1,
                        seller: '1',
                        sellingPrice: 15000,
                        skuName: '35 - Preto',
                        tax: 0,
                        uniqueId: '0F93E9C4926A4CD97FDD4C2599BDF9DB',
                        unitMultiplier: 1,
                      },
                    ],
                    lastChange: '2017-02-16T23:42:47.62285Z',
                    marketingData: null,
                    merchantName: null,
                    openTextField: { attachmentId: 'openTextField', value: null },
                    orderGroup: 'v976778amgh',
                    orderId: 'v976778amgh-01',
                    paymentData: {
                      attachmentId: 'paymentData',
                      giftCards: [],
                      merchantName: 'STORE',
                      payments: [],
                      transactionId: '62FEDE228E2144649CF67812C4E5DD87',
                      transactions: [
                        {
                          isActive: true,
                          merchantName: 'STORE',
                          payments: [],
                          transactionId: '62FEDE228E2144649CF67812C4E5DD87',
                        },
                      ],
                    },
                    ratesAndBenefitsData: {
                      attachmentId: 'ratesAndBenefitsData',
                      rateAndBenefitsIdentifiers: [],
                      teaser: [],
                    },
                    roundingError: 0,
                    salesChannel: '1',
                    sellerOrderId: '00-v976778amgh-01',
                    sellers: [{ id: '1', logo: '', name: 'Store' }],
                    shippingData: {
                      address: {
                        addressId: '49ad09e5fba8434a8ff1e0faa4b60ceb',
                        addressType: 'residential',
                        city: 'Rio de Janeiro',
                        complement: '15º andar',
                        country: 'BRA',
                        geoCoordinates: [],
                        neighborhood: 'Copacabana',
                        number: '123',
                        postalCode: '28050987',
                        receiverName: 'Marcelo',
                        reference: null,
                        state: 'RJ',
                        street: 'Rua da minha casa',
                      },
                      attachmentId: 'shippingData',
                      availableAddresses: [
                        {
                          addressId: '49ad09e5fba8434a8ff1e0faa4b60ceb',
                          addressType: 'residential',
                          city: 'Rio de Janeiro',
                          complement: '15º andar',
                          country: 'BRA',
                          geoCoordinates: [],
                          neighborhood: 'Copacabana',
                          number: '123',
                          postalCode: '28050642',
                          receiverName: 'Marcelo',
                          reference: null,
                          state: 'RJ',
                          street: 'Rua da minha casa',
                        },
                      ],
                      logisticsInfo: [
                        {
                          itemId: '2000016',
                          itemIndex: 0,
                          selectedSla: 'Normal',
                          shipsTo: ['BRA'],
                          slas: [
                            {
                              availableDeliveryWindows: [
                                {
                                  endDateUtc: '2017-03-27T00:00:00+00:00',
                                  lisPrice: 0,
                                  price: 0,
                                  startDateUtc: '2017-03-27T00:00:00+00:00',
                                  tax: 0,
                                },
                                {
                                  endDateUtc: '2017-03-28T00:00:00+00:00',
                                  lisPrice: 0,
                                  price: 0,
                                  startDateUtc: '2017-03-28T00:00:00+00:00',
                                  tax: 0,
                                },
                              ],
                              deliveryIds: [
                                {
                                  courierId: '1de4790',
                                  courierName: 'N2_2',
                                  dockId: 'N2',
                                  quantity: 1,
                                  warehouseId: '1_1',
                                },
                              ],
                              deliveryWindow: null,
                              id: 'n2_2',
                              listPrice: 650,
                              lockTTL: '7d',
                              name: 'n2_2',
                              pickupStoreInfo: {
                                additionalInfo: null,
                                address: null,
                                dockId: null,
                                friendlyName: null,
                                isPickupStore: false,
                              },
                              price: 650,
                              shippingEstimate: '6bd',
                              shippingEstimateDate: null,
                              tax: 0,
                            },
                            {
                              availableDeliveryWindows: [],
                              deliveryIds: [
                                {
                                  courierId: '2p1t',
                                  courierName: 'Post_Test_2',
                                  dockId: 'N2',
                                  quantity: 1,
                                  warehouseId: '1_1',
                                },
                              ],
                              deliveryWindow: null,
                              id: 'Normal',
                              listPrice: 650,
                              lockTTL: '7d',
                              name: 'Normal',
                              pickupStoreInfo: {
                                additionalInfo: null,
                                address: null,
                                dockId: null,
                                friendlyName: null,
                                isPickupStore: false,
                              },
                              price: 650,
                              shippingEstimate: '6bd',
                              shippingEstimateDate: null,
                              tax: 0,
                            },
                            {
                              availableDeliveryWindows: [],
                              deliveryIds: [
                                {
                                  courierId: '1p1t',
                                  courierName: 'Post_Teste',
                                  dockId: 'N2',
                                  quantity: 1,
                                  warehouseId: '1_1',
                                },
                              ],
                              deliveryWindow: null,
                              id: 'P_T',
                              listPrice: 1462,
                              lockTTL: '7d',
                              name: 'P_T',
                              pickupStoreInfo: {
                                additionalInfo: null,
                                address: null,
                                dockId: null,
                                friendlyName: null,
                                isPickupStore: false,
                              },
                              price: 1462,
                              shippingEstimate: '6bd',
                              shippingEstimateDate: null,
                              tax: 0,
                            },
                            {
                              availableDeliveryWindows: [],
                              deliveryIds: [
                                {
                                  courierId: '2B9C2C7D-7A76-485D-94EF-701D041E448C',
                                  courierName: 'Leve 30kg (De: 10000-000 Até: 25999-999) ',
                                  dockId: '1_1_1',
                                  quantity: 1,
                                  warehouseId: '1_1',
                                },
                              ],
                              deliveryWindow: null,
                              id: 'Econômica',
                              listPrice: 2265,
                              lockTTL: '7d',
                              name: 'Econômica',
                              pickupStoreInfo: {
                                additionalInfo: null,
                                address: null,
                                dockId: null,
                                friendlyName: null,
                                isPickupStore: false,
                              },
                              price: 2265,
                              shippingEstimate: '20bd',
                              shippingEstimateDate: null,
                              tax: 0,
                            },
                          ],
                        },
                      ],
                    },
                    state: 'order-created',
                    storeId: null,
                    storePreferencesData: {
                      checkToSavePersonDataByDefault: false,
                      countryCode: 'BRA',
                      currencyCode: 'BRL',
                      currencyFormatInfo: {
                        currencyDecimalDigits: 2,
                        currencyDecimalSeparator: ',',
                        currencyGroupSeparator: '.',
                        currencyGroupSize: 3,
                        startsWithCurrencySymbol: true,
                      },
                      currencyLocale: 1046,
                      currencySymbol: 'R$',
                      templateOptions: { toggleCorporate: false },
                      timeZone: 'E. South America Standard Time',
                    },
                    timeZoneCreationDate: '2017-02-16T21:42:43.9605088',
                    timeZoneLastChange: '2017-02-16T21:42:47.62285',
                    totals: [
                      { id: 'Items', name: 'Total dos Itens', value: 15000 },
                      { id: 'Discounts', name: 'Total dos Descontos', value: 0 },
                      { id: 'Shipping', name: 'Total do Frete', value: 650 },
                      { id: 'Tax', name: 'Total da Taxa', value: 0 },
                    ],
                    userType: '',
                    value: 15650,
                  },
                ],
                transactionData: {
                  gatewayCallbackTemplatePath:
                    '/checkout/gatewayCallback/v976778amgh/{messageCode}',
                  merchantTransactions: [
                    {
                      id: 'STORE',
                      merchantName: 'STORE',
                      payments: [
                        {
                          accountId: null,
                          bin: null,
                          giftCardId: null,
                          giftCardProvider: null,
                          giftCardRedemptionCode: null,
                          paymentSystem: '6',
                          referenceValue: 15650,
                          value: 15650,
                        },
                      ],
                      transactionId: '62FEDE228E2144649CF67812C4E5ER79',
                    },
                  ],
                  receiverUri: 'https://store.vtexpayments.com.br/split/v976778amgh/payments',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: '',
          headers: {},
        },
      },
      security: [],
      summary: 'Place order from an existing cart',
      tags: ['Order placement'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orderFormId: Type.Optional(Type.String({ default: 'ede846222cd44046ba6c638442c3505a' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          interestValue: Type.Optional(
            Type.Integer({
              description: 'Interest rate to be used in case it applies.',
              default: 0,
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pub/orderForms/simulation',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint is used to simulate a cart in VTEX Checkout.\r\n\r\nIt receives an **SKU ID**, the **quantity** of items in the cart and the ID of the **Seller**.\r\n\r\nIt sends back all information about the cart, such as the selling price of each item, rates and benefits data, payment and logistics info.\r\n\r\nThis is useful whenever you need to know the availability of fulfilling an order for a specific cart setting, since the API response will let you know the updated price, inventory and shipping data.\r\n\r\n**Important**: The fields (`sku id`, `quantity`, `seller`, `country`, `postalCode` and `geoCoordinates`) are just examples of content that you can simulate in your cart. You can add more fields to the request as per your need. Access the [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) guide to check the available fields.',
      operationId: 'CartSimulation',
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
                toStandardSchemaV1(
                  Type.Object({
                    country: Type.Optional(
                      Type.String({
                        description:
                          'Three letter ISO code of the country of the shipping address.',
                      }),
                    ),
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          availability: Type.Optional(
                            Type.String({ description: 'Availability.' }),
                          ),
                          id: Type.Optional(Type.String({ description: 'ID of the item.' })),
                          listPrice: Type.Optional(
                            Type.Integer({ description: 'List price in cents.' }),
                          ),
                          measurementUnit: Type.Optional(
                            Type.String({ description: 'Measurement unit.' }),
                          ),
                          offerings: Type.Optional(
                            Type.Array(Type.Any(), {
                              description: 'Array containing offering information.',
                            }),
                          ),
                          parentAssemblyBinding: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Parent assembly binding.' }),
                              Type.Null(),
                            ]),
                          ),
                          parentItemIndex: Type.Optional(
                            Type.Union([
                              Type.Integer({ description: 'Parent item index.' }),
                              Type.Null(),
                            ]),
                          ),
                          price: Type.Optional(Type.Integer({ description: 'Price in cents.' })),
                          priceDefinition: Type.Optional(
                            Type.Object(
                              {
                                calculatedSellingPrice: Type.Optional(
                                  Type.Integer({
                                    description:
                                      "Item's calculated unitary selling price in cents.",
                                  }),
                                ),
                                sellingPrices: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      quantity: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Rounding quantity, meaning how many items are rounded to this value.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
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
                                total: Type.Optional(
                                  Type.Integer({
                                    description: 'Total value for all units of the item in cents.',
                                  }),
                                ),
                              },
                              {
                                description: 'Price information for all units of a specific item.',
                              },
                            ),
                          ),
                          priceTags: Type.Optional(
                            Type.Array(
                              Type.Object({
                                identifier: Type.Optional(
                                  Type.String({ description: 'Price tag identifier.' }),
                                ),
                                isPercentual: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicates whether price tag value is applied through a percentage.',
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Price tag name.' }),
                                ),
                                owner: Type.Optional(
                                  Type.String({
                                    description:
                                      'Identification of the responsible for the price tag.',
                                  }),
                                ),
                                rawValue: Type.Optional(
                                  Type.Integer({ description: 'Price tag raw value.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({ description: 'Price tag value.' }),
                                ),
                              }),
                              {
                                description:
                                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              },
                            ),
                          ),
                          priceValidUntil: Type.Optional(
                            Type.String({ description: 'Price expiration date and time.' }),
                          ),
                          quantity: Type.Optional(
                            Type.Integer({ description: 'The quantity of the item the cart.' }),
                          ),
                          requestIndex: Type.Optional(
                            Type.Integer({ description: 'Request index information.' }),
                          ),
                          rewardValue: Type.Optional(
                            Type.Integer({ description: 'Reward value in cents.' }),
                          ),
                          seller: Type.Optional(
                            Type.String({ description: 'The seller responsible for the SKU.' }),
                          ),
                          sellerChain: Type.Optional(
                            Type.Array(Type.String({ description: 'Seller.' }), {
                              description:
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                            }),
                          ),
                          sellingPrice: Type.Optional(
                            Type.Integer({
                              description:
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                            }),
                          ),
                          tax: Type.Optional(Type.Integer({ description: 'Tax value in cents.' })),
                          unitMultiplier: Type.Optional(
                            Type.Integer({ description: 'Unit multiplier.' }),
                          ),
                        }),
                        { description: 'Information on each item in the cart.' },
                      ),
                    ),
                    logisticsInfo: Type.Optional(
                      Type.Array(
                        Type.Object({
                          addressId: Type.Optional(
                            Type.Union([Type.String({ description: 'Address ID.' }), Type.Null()]),
                          ),
                          deliveryChannels: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({ description: 'Delivery channel ID.' }),
                                ),
                              }),
                              { description: 'List of available delivery channels.' },
                            ),
                          ),
                          itemIndex: Type.Optional(
                            Type.Integer({ description: 'Index of item in items array.' }),
                          ),
                          itemMetadata: Type.Optional(
                            Type.Object(
                              {
                                items: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      assemblyOptions: Type.Optional(
                                        Type.Object(
                                          {
                                            composition: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Composition information.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            id: Type.Optional(
                                              Type.String({ description: 'Item ID.' }),
                                            ),
                                            inputValues: Type.Optional(
                                              Type.Object(
                                                {},
                                                { description: 'Input values information.' },
                                              ),
                                            ),
                                            name: Type.Optional(
                                              Type.String({ description: 'Item name.' }),
                                            ),
                                            required: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'Indicates whether the item is required.',
                                              }),
                                            ),
                                          },
                                          { description: 'Assembly options information.' },
                                        ),
                                      ),
                                      id: Type.Optional(Type.String({ description: 'Item ID.' })),
                                      seller: Type.Optional(
                                        Type.String({ description: 'Seller.' }),
                                      ),
                                    }),
                                    {
                                      description:
                                        'List of objects containing metadata on each item in the order.',
                                    },
                                  ),
                                ),
                              },
                              { description: 'Item metadata.' },
                            ),
                          ),
                          messages: Type.Optional(
                            Type.Array(Type.Any(), {
                              description:
                                'Array containing an object for each message generated by our servers while processing the request.',
                            }),
                          ),
                          pickupPoints: Type.Optional(
                            Type.Array(Type.Any(), {
                              description: 'Array containing pickup points information.',
                            }),
                          ),
                          purchaseConditions: Type.Optional(
                            Type.Object(
                              {
                                itemPurchaseConditions: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      id: Type.Optional(Type.String({ description: 'Item ID.' })),
                                      listPrice: Type.Optional(
                                        Type.Integer({ description: 'List price in cents.' }),
                                      ),
                                      price: Type.Optional(
                                        Type.Integer({ description: 'Price in cents.' }),
                                      ),
                                      seller: Type.Optional(
                                        Type.String({ description: 'Seller.' }),
                                      ),
                                      sellerChain: Type.Optional(
                                        Type.Array(Type.Any(), {
                                          description:
                                            'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                                        }),
                                      ),
                                      slas: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            availableDeliveryWindows: Type.Optional(
                                              Type.Object(
                                                {
                                                  endDateUtc: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        'Delivery window ending day and time in UTC.',
                                                    }),
                                                  ),
                                                  lisPrice: Type.Optional(
                                                    Type.Integer({
                                                      description: 'Delivery window list price.',
                                                    }),
                                                  ),
                                                  price: Type.Optional(
                                                    Type.Integer({
                                                      description: 'Delivery window price.',
                                                    }),
                                                  ),
                                                  startDateUtc: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        'Delivery window starting day and time in UTC.',
                                                    }),
                                                  ),
                                                  tax: Type.Optional(
                                                    Type.Integer({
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
                                            deliveryChannel: Type.Optional(
                                              Type.String({ description: 'Delivery channel.' }),
                                            ),
                                            deliveryIds: Type.Optional(
                                              Type.Array(
                                                Type.Object({
                                                  courierId: Type.Optional(
                                                    Type.String({ description: 'Courier ID.' }),
                                                  ),
                                                  courierName: Type.Optional(
                                                    Type.String({ description: 'Courier name.' }),
                                                  ),
                                                  dockId: Type.Optional(
                                                    Type.String({ description: 'Warehouse ID.' }),
                                                  ),
                                                  quantity: Type.Optional(
                                                    Type.Integer({ description: 'Quantity.' }),
                                                  ),
                                                  warehouseId: Type.Optional(
                                                    Type.String({ description: 'Warehouse ID.' }),
                                                  ),
                                                }),
                                                { description: 'Information on each delivery ID.' },
                                              ),
                                            ),
                                            deliveryWindow: Type.Optional(
                                              Type.Object(
                                                {
                                                  endDateUtc: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        'Delivery window ending day and time in UTC.',
                                                    }),
                                                  ),
                                                  lisPrice: Type.Optional(
                                                    Type.Integer({
                                                      description: 'Delivery window list price.',
                                                    }),
                                                  ),
                                                  price: Type.Optional(
                                                    Type.Integer({
                                                      description: 'Delivery window price.',
                                                    }),
                                                  ),
                                                  startDateUtc: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        'Delivery window starting day and time in UTC.',
                                                    }),
                                                  ),
                                                  tax: Type.Optional(
                                                    Type.Integer({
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
                                            id: Type.Optional(
                                              Type.String({ description: 'SLA ID.' }),
                                            ),
                                            listPrice: Type.Optional(
                                              Type.Integer({ description: 'List price in cents.' }),
                                            ),
                                            lockTTL: Type.Optional(
                                              Type.String({
                                                description: 'Estimate date of delivery.',
                                              }),
                                            ),
                                            name: Type.Optional(
                                              Type.String({ description: 'SLA name.' }),
                                            ),
                                            pickupDistance: Type.Optional(
                                              Type.Integer({
                                                description: 'Pickup point distance.',
                                              }),
                                            ),
                                            pickupPointId: Type.Optional(
                                              Type.Union([
                                                Type.String({ description: 'Pickup point ID.' }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            pickupStoreInfo: Type.Optional(
                                              Type.Object(
                                                {
                                                  additionalInfo: Type.Optional(
                                                    Type.Union([
                                                      Type.String({
                                                        description: 'Additional information.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  address: Type.Optional(
                                                    Type.Union([
                                                      Type.Object(
                                                        {},
                                                        { description: 'Address information.' },
                                                      ),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  dockId: Type.Optional(
                                                    Type.Union([
                                                      Type.String({
                                                        description: 'Corresponding dock ID.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  friendlyName: Type.Optional(
                                                    Type.Union([
                                                      Type.String({
                                                        description: 'Friendly name.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  isPickupStore: Type.Optional(
                                                    Type.Boolean({
                                                      description:
                                                        'Indicates whether it is the pickup store.',
                                                    }),
                                                  ),
                                                },
                                                { description: 'Information on the pickup store.' },
                                              ),
                                            ),
                                            polygonName: Type.Optional(
                                              Type.Union([
                                                Type.String({ description: 'Polygon name.' }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            price: Type.Optional(
                                              Type.Integer({ description: 'Price in cents.' }),
                                            ),
                                            shippingEstimate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                              }),
                                            ),
                                            shippingEstimateDate: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Shipping estimate date.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            tax: Type.Optional(
                                              Type.Integer({ description: 'Tax in cents.' }),
                                            ),
                                            transitTime: Type.Optional(
                                              Type.String({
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
                          quantity: Type.Optional(Type.Integer({ description: 'Quantity.' })),
                          selectedDeliveryChannel: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          selectedSla: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Selected SLA. For example, `"normal"` or `"express"`.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          shipsTo: Type.Optional(
                            Type.Array(Type.Any(), {
                              description: 'List of countries that the item may be shipped to.',
                            }),
                          ),
                          slas: Type.Optional(
                            Type.Array(
                              Type.Object({
                                availableDeliveryWindows: Type.Optional(
                                  Type.Object(
                                    {
                                      endDateUtc: Type.Optional(
                                        Type.String({
                                          description:
                                            'Delivery window ending day and time in UTC.',
                                        }),
                                      ),
                                      lisPrice: Type.Optional(
                                        Type.Integer({
                                          description: 'Delivery window list price.',
                                        }),
                                      ),
                                      price: Type.Optional(
                                        Type.Integer({ description: 'Delivery window price.' }),
                                      ),
                                      startDateUtc: Type.Optional(
                                        Type.String({
                                          description:
                                            'Delivery window starting day and time in UTC.',
                                        }),
                                      ),
                                      tax: Type.Optional(
                                        Type.Integer({ description: 'Delivery window tax.' }),
                                      ),
                                    },
                                    {
                                      description:
                                        'This object contains information about the delivery window available to the shopper.',
                                    },
                                  ),
                                ),
                                deliveryChannel: Type.Optional(
                                  Type.String({ description: 'Delivery channel.' }),
                                ),
                                deliveryIds: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      courierId: Type.Optional(
                                        Type.String({ description: 'Courier ID.' }),
                                      ),
                                      courierName: Type.Optional(
                                        Type.String({ description: 'Courier name.' }),
                                      ),
                                      dockId: Type.Optional(
                                        Type.String({ description: 'Warehouse ID.' }),
                                      ),
                                      quantity: Type.Optional(
                                        Type.Integer({ description: 'Quantity.' }),
                                      ),
                                      warehouseId: Type.Optional(
                                        Type.String({ description: 'Warehouse ID.' }),
                                      ),
                                    }),
                                    { description: 'Information on each delivery ID.' },
                                  ),
                                ),
                                deliveryWindow: Type.Optional(
                                  Type.Object(
                                    {
                                      endDateUtc: Type.Optional(
                                        Type.String({
                                          description:
                                            'Delivery window ending day and time in UTC.',
                                        }),
                                      ),
                                      lisPrice: Type.Optional(
                                        Type.Integer({
                                          description: 'Delivery window list price.',
                                        }),
                                      ),
                                      price: Type.Optional(
                                        Type.Integer({ description: 'Delivery window price.' }),
                                      ),
                                      startDateUtc: Type.Optional(
                                        Type.String({
                                          description:
                                            'Delivery window starting day and time in UTC.',
                                        }),
                                      ),
                                      tax: Type.Optional(
                                        Type.Integer({ description: 'Delivery window tax.' }),
                                      ),
                                    },
                                    {
                                      description:
                                        'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                    },
                                  ),
                                ),
                                id: Type.Optional(Type.String({ description: 'SLA ID.' })),
                                listPrice: Type.Optional(
                                  Type.Integer({ description: 'List price in cents.' }),
                                ),
                                lockTTL: Type.Optional(
                                  Type.String({ description: 'Estimate date of delivery.' }),
                                ),
                                name: Type.Optional(Type.String({ description: 'SLA name.' })),
                                pickupDistance: Type.Optional(
                                  Type.Integer({ description: 'Pickup point distance.' }),
                                ),
                                pickupPointId: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Pickup point ID.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                pickupStoreInfo: Type.Optional(
                                  Type.Object(
                                    {
                                      additionalInfo: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Additional information.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      address: Type.Optional(
                                        Type.Union([
                                          Type.Object({}, { description: 'Address information.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      dockId: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Corresponding dock ID.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      friendlyName: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Friendly name.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      isPickupStore: Type.Optional(
                                        Type.Boolean({
                                          description: 'Indicates whether it is the pickup store.',
                                        }),
                                      ),
                                    },
                                    { description: 'Information on the pickup store.' },
                                  ),
                                ),
                                polygonName: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Polygon name.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                price: Type.Optional(
                                  Type.Integer({ description: 'Price in cents.' }),
                                ),
                                shippingEstimate: Type.Optional(
                                  Type.String({
                                    description:
                                      'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                  }),
                                ),
                                shippingEstimateDate: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Shipping estimate date.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                tax: Type.Optional(Type.Integer({ description: 'Tax in cents.' })),
                                transitTime: Type.Optional(
                                  Type.String({
                                    description:
                                      'Transit time. For instance, "three business days" is represented as `3bd`.',
                                  }),
                                ),
                              }),
                              { description: 'Information on available SLAs.' },
                            ),
                          ),
                          subscriptionData: Type.Optional(
                            Type.Union([
                              Type.Object({}, { description: 'Subscription information.' }),
                              Type.Null(),
                            ]),
                          ),
                          totals: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(Type.String({ description: 'Total ID.' })),
                                name: Type.Optional(Type.String({ description: 'Total name.' })),
                                value: Type.Optional(Type.Integer({ description: 'Total value.' })),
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
                    marketingData: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    paymentData: Type.Optional(
                      Type.Object(
                        {
                          availableAccounts: Type.Optional(
                            Type.Array(Type.Any(), { description: 'Available accounts.' }),
                          ),
                          availableAssociations: Type.Optional(
                            Type.Object({}, { description: 'Available associations.' }),
                          ),
                          availableTokens: Type.Optional(
                            Type.Array(Type.Any(), { description: 'Available tokens.' }),
                          ),
                          giftCardMessages: Type.Optional(
                            Type.Array(Type.Any(), { description: 'Array of gift card messages.' }),
                          ),
                          giftCards: Type.Optional(
                            Type.Array(Type.Any(), {
                              description: 'Gift card information, if it applies to the order.',
                            }),
                          ),
                          installmentOptions: Type.Optional(
                            Type.Object(
                              {
                                bin: Type.Optional(
                                  Type.Union([Type.String({ description: 'Bin.' }), Type.Null()]),
                                ),
                                installments: Type.Optional(
                                  Type.Object(
                                    {
                                      count: Type.Optional(
                                        Type.Integer({ description: 'Count information.' }),
                                      ),
                                      hasInterestRate: Type.Optional(
                                        Type.Boolean({
                                          description:
                                            'Indicates whether the payment has interest.',
                                        }),
                                      ),
                                      interestRate: Type.Optional(
                                        Type.Integer({ description: 'Interest rate value.' }),
                                      ),
                                      sellerMerchantInstallments: Type.Optional(
                                        Type.Array(Type.Any(), {
                                          description: 'Seller merchant installments information.',
                                        }),
                                      ),
                                      total: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                                        }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Value of the order without the interest rate. The value is shown without separating cents.',
                                        }),
                                      ),
                                    },
                                    { description: 'Installments information.' },
                                  ),
                                ),
                                paymentGroupName: Type.Optional(
                                  Type.String({ description: 'Payment group name.' }),
                                ),
                                paymentName: Type.Optional(
                                  Type.String({ description: 'Payment name.' }),
                                ),
                                paymentSystem: Type.Optional(
                                  Type.Integer({ description: 'Payment system identification.' }),
                                ),
                                value: Type.Optional(
                                  Type.Integer({
                                    description: 'Total value assigned to this payment.',
                                  }),
                                ),
                              },
                              { description: 'Installment options information.' },
                            ),
                          ),
                          paymentSystems: Type.Optional(
                            Type.Array(
                              Type.Object({
                                availablePayments: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Availability of payment.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                description: Type.Optional(
                                  Type.String({ description: 'Description.' }),
                                ),
                                displayDocument: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether a document is shown.',
                                  }),
                                ),
                                dueDate: Type.Optional(
                                  Type.String({ description: 'Payment due date.' }),
                                ),
                                groupName: Type.Optional(
                                  Type.String({ description: 'Payment group name.' }),
                                ),
                                id: Type.Optional(
                                  Type.Integer({ description: 'Payment system ID.' }),
                                ),
                                isCustom: Type.Optional(
                                  Type.Boolean({ description: 'Indicates whether it is custom.' }),
                                ),
                                name: Type.Optional(
                                  Type.String({ description: 'Payment system name.' }),
                                ),
                                requiresAuthentication: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether a authentication is required.',
                                  }),
                                ),
                                requiresDocument: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether a document is required.',
                                  }),
                                ),
                                stringId: Type.Optional(Type.String({ description: 'String ID.' })),
                                template: Type.Optional(Type.String({ description: 'Template.' })),
                                validator: Type.Optional(
                                  Type.Union([
                                    Type.Object({}, { description: 'Payment system validator.' }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                              { description: 'Information on payment systems.' },
                            ),
                          ),
                          payments: Type.Optional(
                            Type.Array(Type.Any(), { description: 'Information on each payment.' }),
                          ),
                        },
                        { description: 'Payment data information.' },
                      ),
                    ),
                    postalCode: Type.Optional(
                      Type.Union([Type.String({ description: 'Postal Code.' }), Type.Null()]),
                    ),
                    ratesAndBenefitsData: Type.Optional(
                      Type.Object(
                        {
                          rateAndBenefitsIdentifiers: Type.Optional(
                            Type.Array(Type.Any(), {
                              description: 'List with rates and benefits identifiers.',
                            }),
                          ),
                          teaser: Type.Optional(
                            Type.Array(Type.Any(), {
                              description: 'List with rates and benefits teasers.',
                            }),
                          ),
                        },
                        {
                          description: 'Information on rates and benefits that apply to the order.',
                        },
                      ),
                    ),
                    selectableGifts: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Array containing the data of the item selected as a gift.',
                      }),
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
      security: [],
      summary: 'Cart simulation',
      tags: ['Shopping cart'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/checkout/pub/orders',
    describeRoute({
      deprecated: false,
      description:
        'Places order without having any prior cart information. This means all information on items, client, payment and shipping must be sent in the body.\r\n\r\n>⚠️ The authentication of this endpoint is required if you are creating an order with an item that has an attachment that creates a Subscription. For more information, access [Subscriptions API](https://developers.vtex.com/docs/api-reference/subscriptions-api-v3).',
      operationId: 'PlaceOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                orderForm: null,
                orders: [
                  {
                    allowCancellation: false,
                    allowChangeSeller: false,
                    allowEdition: false,
                    changeData: null,
                    checkedInPickupPointId: null,
                    clientPreferencesData: null,
                    clientProfileData: {
                      corporateDocument: null,
                      corporateName: null,
                      corporatePhone: null,
                      customerClass: null,
                      document: '12345678900',
                      documentType: 'cpf',
                      email: 'clark.kent@example.com',
                      firstName: 'Clark',
                      isCorporate: false,
                      lastName: 'Kent',
                      phone: '+5521998765432',
                      profileCompleteOnLoading: false,
                      profileErrorOnLoading: null,
                      stateInscription: null,
                      tradeName: null,
                    },
                    commercialConditionData: null,
                    creationDate: '2021-07-13T18:33:25.3029443Z',
                    customData: null,
                    followUpEmail: '6c10d76b5170456d89823b38b7c8f6ac@ct.vtex.com.br',
                    giftRegistryData: null,
                    hooksData: null,
                    hostName: 'mystore',
                    invoiceData: null,
                    isCheckedIn: false,
                    isCompleted: false,
                    isUserDataVisible: true,
                    itemMetadata: {
                      items: [
                        {
                          assemblyOptions: [],
                          detailUrl: '/chopp-brahma-claro-30l/p',
                          ean: null,
                          id: '2',
                          imageUrl:
                            'http://mystore.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                          name: 'Chopp Brahma Claro 30L',
                          productId: '2',
                          refId: 'CBC30L',
                          seller: '1',
                          skuName: 'Chopp Brahma Claro 30L',
                        },
                      ],
                    },
                    items: [
                      {
                        additionalInfo: {
                          brandId: '2000000',
                          brandName: 'Brahma',
                          dimension: null,
                          offeringInfo: null,
                          offeringType: null,
                          offeringTypeId: null,
                        },
                        assemblies: [],
                        attachmentOfferings: [],
                        attachments: [],
                        availability: 'available',
                        bundleItems: [],
                        components: [],
                        detailUrl: '/chopp-brahma-claro-30l/p',
                        ean: null,
                        id: '2',
                        imageUrl:
                          'http://mystore.vteximg.com.br/arquivos/ids/155400-55-55/30l_v2.png?v=637303412106100000',
                        isGift: false,
                        listPrice: 49900,
                        manualPrice: null,
                        manualPriceAppliedBy: null,
                        manufacturerCode: null,
                        measurementUnit: 'un',
                        modalType: null,
                        name: 'Chopp Brahma Claro 30L',
                        offerings: [],
                        parentAssemblyBinding: null,
                        parentItemIndex: null,
                        preSaleDate: null,
                        price: 32890,
                        priceDefinition: {
                          calculatedSellingPrice: 32890,
                          sellingPrices: [{ quantity: 1, value: 32890 }],
                          total: 32890,
                        },
                        priceTags: [],
                        priceValidUntil: '2022-07-13T18:30:46Z',
                        productCategories: { '1': 'Bebidas' },
                        productCategoryIds: '/1/',
                        productId: '2',
                        productRefId: '',
                        quantity: 1,
                        refId: 'CBC30L',
                        rewardValue: 0,
                        seller: '1',
                        sellerChain: ['1'],
                        sellingPrice: 32890,
                        skuName: 'Chopp Brahma Claro 30L',
                        tax: 0,
                        uniqueId: '9D6E447B3FF64CEDA33B17C01379C119',
                        unitMultiplier: 1,
                      },
                    ],
                    lastChange: '2021-07-13T18:33:27.736557Z',
                    marketingData: null,
                    merchantName: null,
                    openTextField: { value: null },
                    orderFormCreationDate: '2021-07-13T18:33:25.1313373Z',
                    orderGroup: '1146512005522',
                    orderId: '1146512005522-01',
                    paymentData: {
                      giftCards: [],
                      transactions: [
                        {
                          isActive: true,
                          merchantName: 'MYSTORE',
                          payments: [],
                          sharedTransaction: false,
                          transactionId: '296D6D245C17437E823EB77E403FC88D',
                        },
                      ],
                    },
                    ratesAndBenefitsData: { rateAndBenefitsIdentifiers: [], teaser: [] },
                    roundingError: 0,
                    salesChannel: '1',
                    sellerOrderId: '00-1146512005522-01',
                    sellers: [{ id: '1', logo: '', name: 'Tracking QA' }],
                    shippingData: {
                      address: {
                        addressId: 'teste',
                        addressType: 'residential',
                        city: 'Brasília',
                        complement: '15º andar',
                        country: 'BRA',
                        geoCoordinates: [-47.924747467041016, -15.832582473754883],
                        isDisposable: true,
                        neighborhood: 'Copacabana',
                        number: '123',
                        postalCode: '70386000',
                        receiverName: 'Clark Kent',
                        reference: null,
                        state: 'DF',
                        street: 'Rua da minha casa',
                      },
                      availableAddresses: [
                        {
                          addressId: 'teste',
                          addressType: 'residential',
                          city: 'Rio de Janeiro',
                          complement: '15º andar',
                          country: 'BRA',
                          geoCoordinates: [-47.924747467041016, -15.832582473754883],
                          isDisposable: true,
                          neighborhood: 'Copacabana',
                          number: '123',
                          postalCode: '12345000',
                          receiverName: 'Clark Kent',
                          reference: null,
                          state: 'RJ',
                          street: 'Rua da minha casa',
                        },
                      ],
                      logisticsInfo: [
                        {
                          addressId: 'teste',
                          deliveryChannels: [{ id: 'delivery' }, { id: 'pickup-in-point' }],
                          itemId: '2',
                          itemIndex: 0,
                          selectedDeliveryChannel: 'delivery',
                          selectedSla: 'Normal',
                          shipsTo: ['BRA', 'COL', 'USA'],
                          slas: [
                            {
                              availableDeliveryWindows: [],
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
                              deliveryWindow: null,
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
                      pickupPoints: [],
                      selectedAddresses: [
                        {
                          addressId: 'teste',
                          addressType: 'residential',
                          city: 'Rio de Janeiro',
                          complement: '15º andar',
                          country: 'BRA',
                          geoCoordinates: [-47.924747467041016, -15.832582473754883],
                          isDisposable: true,
                          neighborhood: 'Copacabana',
                          number: '123',
                          postalCode: '12345000',
                          receiverName: 'Clark Kent',
                          reference: null,
                          state: 'RJ',
                          street: 'Rua da minha casa',
                        },
                      ],
                    },
                    state: null,
                    storeId: null,
                    storePreferencesData: {
                      countryCode: 'BRA',
                      currencyCode: 'BRL',
                      currencyFormatInfo: {
                        currencyDecimalDigits: 2,
                        currencyDecimalSeparator: ',',
                        currencyGroupSeparator: '.',
                        currencyGroupSize: 3,
                        startsWithCurrencySymbol: true,
                      },
                      currencyLocale: 1046,
                      currencySymbol: 'R$',
                      saveUserData: false,
                      timeZone: 'E. South America Standard Time',
                    },
                    subscriptionData: null,
                    taxData: null,
                    timeZoneCreationDate: '2021-07-13T15:33:25.3029443',
                    timeZoneLastChange: '2021-07-13T15:33:27.736557',
                    totals: [
                      { id: 'Items', name: 'Total dos Itens', value: 32890 },
                      { id: 'Discounts', name: 'Total dos Descontos', value: 0 },
                      { id: 'Shipping', name: 'Total do Frete', value: 1500 },
                      { id: 'Tax', name: 'Total da Taxa', value: 0 },
                    ],
                    userType: '',
                    value: 34390,
                  },
                ],
                salesAssociateData: { salesAssociateId: 'seller123' },
                transactionData: {
                  gatewayCallbackTemplatePath:
                    '/checkout/gatewayCallback/1146512005522/{messageCode}',
                  merchantTransactions: [
                    {
                      id: 'MYSTORE',
                      merchantName: 'MYSTORE',
                      payments: [
                        {
                          accountId: null,
                          bin: null,
                          giftCardId: null,
                          giftCardProvider: null,
                          giftCardRedemptionCode: null,
                          paymentSystem: '6',
                          referenceValue: 34390,
                          tokenId: null,
                          value: 34390,
                        },
                      ],
                      transactionId: '296D6D245C17437E823EB77E403FC88D',
                    },
                  ],
                  receiverUri: 'https://mystore.vtexpayments.com.br/split/1146512005522/payments',
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    orderForm: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'This is `null` since this request does not depend on any previously existing orderForm information in the platform.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    orders: Type.Optional(
                      Type.Array(
                        Type.Object({
                          allowCancelation: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether cancelation is allowed.',
                            }),
                          ),
                          allowChangeSeller: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether seller changing is allowed.',
                            }),
                          ),
                          allowEdition: Type.Optional(
                            Type.Boolean({ description: 'Indicates whether edition is allowed.' }),
                          ),
                          checkedInPickupPointId: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Checked in pickuppoint.' }),
                              Type.Null(),
                            ]),
                          ),
                          clientProfileData: Type.Optional(
                            Type.Object(
                              {
                                corporateDocument: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Corporate document, if the customer is a legal entity.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                corporateName: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Company name, if the customer is a legal entity.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                corporatePhone: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Corporate phone number, if the customer is a legal entity.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                customerClass: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Customer class.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                document: Type.Optional(
                                  Type.String({
                                    description: 'Document informed by the customer.',
                                  }),
                                ),
                                documentType: Type.Optional(
                                  Type.String({
                                    description: 'Type of the document informed by the customer.',
                                  }),
                                ),
                                email: Type.Optional(
                                  Type.String({ description: 'Email address.' }),
                                ),
                                firstName: Type.Optional(
                                  Type.String({ description: 'First name.' }),
                                ),
                                isCorporate: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicates whether the customer is a legal entity.',
                                  }),
                                ),
                                lastName: Type.Optional(Type.String({ description: 'Last name.' })),
                                phone: Type.Optional(Type.String({ description: 'Phone number.' })),
                                profileCompleteOnLoading: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicates whether profile is complete on loading.',
                                  }),
                                ),
                                profileErrorOnLoading: Type.Optional(
                                  Type.Union([
                                    Type.Boolean({
                                      description:
                                        'Indicates whether profile presents error on loading.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                stateInscription: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'State inscription, if the customer is a legal entity.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                tradeName: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Trade name, if the customer is a legal entity.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: "Customer's profile information." },
                            ),
                          ),
                          creationDate: Type.Optional(
                            Type.String({ description: 'Creation date.' }),
                          ),
                          followUpEmail: Type.Optional(
                            Type.String({ description: 'Follow up email address.' }),
                          ),
                          hostName: Type.Optional(Type.String({ description: 'Host name.' })),
                          isCheckedIn: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether order is checked in.',
                              default: false,
                            }),
                          ),
                          isCompleted: Type.Optional(
                            Type.Boolean({ description: 'Indicates whether order is completed.' }),
                          ),
                          isUserDataVisible: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether user data is visible.',
                            }),
                          ),
                          itemMetadata: Type.Optional(
                            Type.Object(
                              {
                                items: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      detailUrl: Type.Optional(
                                        Type.String({ description: 'Detail URL.' }),
                                      ),
                                      ean: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'European Article Number.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      id: Type.Optional(Type.String({ description: 'Item ID.' })),
                                      imageUrl: Type.Optional(
                                        Type.String({ description: 'Image URL.' }),
                                      ),
                                      name: Type.Optional(
                                        Type.String({ description: 'Product name.' }),
                                      ),
                                      productId: Type.Optional(
                                        Type.String({ description: 'Product ID.' }),
                                      ),
                                      refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                                      seller: Type.Optional(
                                        Type.String({ description: 'Seller.' }),
                                      ),
                                      skuName: Type.Optional(
                                        Type.String({ description: 'SKU name.' }),
                                      ),
                                    }),
                                    {
                                      description:
                                        'List of objects containing metadata on each item in the order.',
                                    },
                                  ),
                                ),
                              },
                              { description: 'Item metadata.' },
                            ),
                          ),
                          items: Type.Optional(
                            Type.Array(
                              Type.Object({
                                additionalInfo: Type.Optional(
                                  Type.Object(
                                    {
                                      brandId: Type.Optional(
                                        Type.String({ description: 'Brand ID.' }),
                                      ),
                                      brandName: Type.Optional(
                                        Type.String({ description: 'Brand name.' }),
                                      ),
                                      dimension: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Dimension.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      offeringInfo: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Offering information.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      offeringType: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Offering type.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      offeringTypeId: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Offering type ID.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    },
                                    { description: 'Additional information.' },
                                  ),
                                ),
                                attachments: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'Array containing information on attachments.',
                                  }),
                                ),
                                availability: Type.Optional(
                                  Type.String({ description: 'Availability' }),
                                ),
                                bundleItems: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      id: Type.Optional(
                                        Type.Integer({ description: 'Service identifier.' }),
                                      ),
                                      name: Type.Optional(
                                        Type.String({ description: 'Service name.' }),
                                      ),
                                      price: Type.Optional(
                                        Type.Integer({ description: 'Service price in cents.' }),
                                      ),
                                      type: Type.Optional(
                                        Type.String({ description: 'Service type.' }),
                                      ),
                                    }),
                                    {
                                      description:
                                        'Information on services sold along with the SKU. Example: a gift package.',
                                    },
                                  ),
                                ),
                                detailUrl: Type.Optional(
                                  Type.String({ description: 'Detail URL.' }),
                                ),
                                ean: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'European Article Number.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                id: Type.Optional(Type.String({ description: 'ID of the item.' })),
                                imageUrl: Type.Optional(Type.String({ description: 'Image URL.' })),
                                isGift: Type.Optional(
                                  Type.Boolean({
                                    description: 'Indicates whether item is a gift.',
                                  }),
                                ),
                                listPrice: Type.Optional(
                                  Type.Integer({ description: 'List price in cents.' }),
                                ),
                                manualPrice: Type.Optional(
                                  Type.Union([
                                    Type.Integer({ description: 'Manual price in cents.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                manualPriceAppliedBy: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'User that applied the manual price, if that is the case.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                manufacturerCode: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Manufacturer code.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                measurementUnit: Type.Optional(
                                  Type.String({ description: 'Measurement unit' }),
                                ),
                                modalType: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Modal type.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                name: Type.Optional(Type.String({ description: 'Product name.' })),
                                parentAssemblyBinding: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Parent assembly binding.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                parentItemIndex: Type.Optional(
                                  Type.Union([
                                    Type.Integer({ description: 'Parent item index.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                preSaleDate: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Presale date.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                price: Type.Optional(
                                  Type.Integer({ description: 'Price in cents.' }),
                                ),
                                priceDefinition: Type.Optional(
                                  Type.Object(
                                    {
                                      calculatedSellingPrice: Type.Optional(
                                        Type.Integer({
                                          description:
                                            "Item's calculated unitary selling price in cents.",
                                        }),
                                      ),
                                      sellingPrices: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            quantity: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'Rounding quantity, meaning how many items are rounded to this value.',
                                              }),
                                            ),
                                            value: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'Value in cents for that specific rounding.',
                                              }),
                                            ),
                                          }),
                                          {
                                            description:
                                              'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                                          },
                                        ),
                                      ),
                                      total: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Total value for all units of the item in cents.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Price information for all units of a specific item.',
                                    },
                                  ),
                                ),
                                priceTags: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      identifier: Type.Optional(
                                        Type.String({ description: 'Price tag identifier.' }),
                                      ),
                                      isPercentual: Type.Optional(
                                        Type.Boolean({
                                          description:
                                            'Indicates whether price tag value is applied through a percentage.',
                                        }),
                                      ),
                                      name: Type.Optional(
                                        Type.String({ description: 'Price tag name.' }),
                                      ),
                                      rawValue: Type.Optional(
                                        Type.Integer({ description: 'Price tag raw value.' }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({ description: 'Price tag value.' }),
                                      ),
                                    }),
                                    {
                                      description:
                                        'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                                    },
                                  ),
                                ),
                                priceValidUntil: Type.Optional(
                                  Type.String({ description: 'Price expiration date and time.' }),
                                ),
                                productCategories: Type.Optional(
                                  Type.Object(
                                    {
                                      '{ID}': Type.Optional(
                                        Type.String({
                                          description:
                                            'Product category corresponding to the ID in the field key.',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Object, where each field is an ID from `productCategoryIds`.',
                                    },
                                  ),
                                ),
                                productCategoryIds: Type.Optional(
                                  Type.String({ description: 'Product category IDs.' }),
                                ),
                                productId: Type.Optional(
                                  Type.String({ description: 'Product ID.' }),
                                ),
                                productRefId: Type.Optional(
                                  Type.String({ description: 'Product Ref ID.' }),
                                ),
                                quantity: Type.Optional(Type.Integer({ description: 'Quantity.' })),
                                refId: Type.Optional(Type.String({ description: 'Ref ID.' })),
                                rewardValue: Type.Optional(
                                  Type.Integer({ description: 'Reward value in cents.' }),
                                ),
                                seller: Type.Optional(Type.String({ description: 'Seller.' })),
                                sellerChain: Type.Optional(
                                  Type.Array(Type.String({ description: 'Seller.' }), {
                                    description:
                                      'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                                  }),
                                ),
                                sellingPrice: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                                  }),
                                ),
                                skuName: Type.Optional(Type.String({ description: 'SKU name.' })),
                                tax: Type.Optional(
                                  Type.Integer({ description: 'Tax value in cents.' }),
                                ),
                                uniqueId: Type.Optional(Type.String({ description: 'Unique ID.' })),
                                unitMultiplier: Type.Optional(
                                  Type.Integer({ description: 'Unit multiplier' }),
                                ),
                              }),
                              { description: 'Information on each item in the order.' },
                            ),
                          ),
                          lastChange: Type.Optional(Type.String({ description: 'Last change.' })),
                          merchantName: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Merchant name.' }),
                              Type.Null(),
                            ]),
                          ),
                          orderFormCreationDate: Type.Optional(
                            Type.String({ description: '`orderForm` creation date.' }),
                          ),
                          orderGroup: Type.Optional(
                            Type.String({
                              description:
                                'Order group. Orders that involve different sellers are split into different orders of a same order group.',
                            }),
                          ),
                          orderId: Type.Optional(
                            Type.String({
                              description: 'ID of the order in the Order Management System (OMS).',
                            }),
                          ),
                          paymentData: Type.Optional(
                            Type.Object(
                              {
                                giftCards: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      balance: Type.Optional(
                                        Type.Integer({
                                          description: 'Gift card balance in cents.',
                                        }),
                                      ),
                                      id: Type.Optional(
                                        Type.String({ description: 'Gift card ID.' }),
                                      ),
                                      inUse: Type.Optional(
                                        Type.Boolean({
                                          description: 'Indicates whether gift card is in use.',
                                        }),
                                      ),
                                      isSpecialCard: Type.Optional(
                                        Type.Boolean({
                                          description: 'Indicates whether gift card is special.',
                                        }),
                                      ),
                                      name: Type.Optional(
                                        Type.String({ description: 'Gift card name.' }),
                                      ),
                                      redemptionCode: Type.Optional(
                                        Type.String({ description: 'Gift card redemption code.' }),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({ description: 'Gift card value in cents.' }),
                                      ),
                                    }),
                                    {
                                      description:
                                        'Gift card information, if it applies to the order.',
                                    },
                                  ),
                                ),
                                transactions: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      isActive: Type.Optional(
                                        Type.Boolean({
                                          description: 'Indicates whether transaction is active.',
                                        }),
                                      ),
                                      merchantName: Type.Optional(
                                        Type.String({ description: 'Merchant name.' }),
                                      ),
                                      payments: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            accountId: Type.Optional(
                                              Type.String({ description: 'Account ID.' }),
                                            ),
                                            bin: Type.Optional(
                                              Type.String({ description: 'Bin.' }),
                                            ),
                                            installments: Type.Optional(
                                              Type.Integer({
                                                description: 'Number of installments.',
                                              }),
                                            ),
                                            paymentSystem: Type.Optional(
                                              Type.String({ description: 'Payment system.' }),
                                            ),
                                            referenceValue: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                              }),
                                            ),
                                            value: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'Value including interest, in case it applies. Displayed in cents.',
                                              }),
                                            ),
                                          }),
                                          { description: 'Information on each payment.' },
                                        ),
                                      ),
                                      sharedTransaction: Type.Optional(
                                        Type.Boolean({
                                          description: 'Indicates whather transaction is shared.',
                                        }),
                                      ),
                                      transactionId: Type.Optional(
                                        Type.String({ description: 'Transaction ID.' }),
                                      ),
                                    }),
                                    {
                                      description:
                                        'Information on each transaction pertinent to the order.',
                                    },
                                  ),
                                ),
                              },
                              { description: "Information on the order's payment." },
                            ),
                          ),
                          ratesAndBenefitsData: Type.Optional(
                            Type.Object(
                              {
                                rateAndBenefitsIdentifiers: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'List with rates and benefits identifiers.',
                                  }),
                                ),
                                teaser: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'List with rates and benefits teasers.',
                                  }),
                                ),
                              },
                              {
                                description:
                                  'Information on rates and benefits that apply to the order.',
                              },
                            ),
                          ),
                          roundingError: Type.Optional(
                            Type.Integer({ description: 'Rounding error.' }),
                          ),
                          salesAssociateId: Type.Optional(
                            Type.String({
                              description: 'Sales Associate (Seller) identification code.',
                            }),
                          ),
                          salesChannel: Type.Optional(
                            Type.String({ description: 'Sales channel.' }),
                          ),
                          sellerOrderId: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'ID of the order in the seller.' }),
                              Type.Null(),
                            ]),
                          ),
                          sellers: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(Type.String({ description: 'Seller ID.' })),
                                logo: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Seller logo.' }),
                                    Type.Null(),
                                  ]),
                                ),
                                name: Type.Optional(Type.String({ description: 'Seller name.' })),
                              }),
                              { description: 'Information on each seller.' },
                            ),
                          ),
                          shippingData: Type.Optional(
                            Type.Object(
                              {
                                address: Type.Optional(
                                  Type.Object(
                                    {
                                      addressId: Type.Optional(
                                        Type.String({ description: 'Address ID.' }),
                                      ),
                                      addressType: Type.Optional(
                                        Type.String({
                                          description:
                                            'Type of address. For example, `Residential` or `Pickup`.',
                                        }),
                                      ),
                                      city: Type.Optional(
                                        Type.String({
                                          description: 'City of the shipping address.',
                                        }),
                                      ),
                                      complement: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description:
                                              'Complement to the shipping address, in case it applies.',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      country: Type.Optional(
                                        Type.String({
                                          description:
                                            'Three letter ISO code of the country of the shipping address.',
                                        }),
                                      ),
                                      geoCoordinates: Type.Optional(
                                        Type.Array(Type.Number(), {
                                          description:
                                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                        }),
                                      ),
                                      isDisposable: Type.Optional(
                                        Type.Boolean({
                                          description: 'Indicates whether address is disposable.',
                                        }),
                                      ),
                                      neighborhood: Type.Optional(
                                        Type.String({
                                          description: 'Neighborhood of the shipping address.',
                                        }),
                                      ),
                                      number: Type.Optional(
                                        Type.String({
                                          description:
                                            'Number of the building, house or apartment in the shipping address.',
                                        }),
                                      ),
                                      postalCode: Type.Optional(
                                        Type.String({ description: 'Postal code.' }),
                                      ),
                                      receiverName: Type.Optional(
                                        Type.String({
                                          description:
                                            'Name of the person who is going to receive the order.',
                                        }),
                                      ),
                                      reference: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description:
                                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      state: Type.Optional(
                                        Type.String({
                                          description: 'State of the shipping address.',
                                        }),
                                      ),
                                      street: Type.Optional(
                                        Type.String({
                                          description: 'Street of the shipping address.',
                                        }),
                                      ),
                                    },
                                    { description: 'Address information.' },
                                  ),
                                ),
                                availableAddresses: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      addressId: Type.Optional(
                                        Type.String({ description: 'Address ID.' }),
                                      ),
                                      addressType: Type.Optional(
                                        Type.String({
                                          description:
                                            'Type of address. For example, `Residential` or `Pickup`.',
                                        }),
                                      ),
                                      city: Type.Optional(
                                        Type.String({
                                          description: 'City of the shipping address.',
                                        }),
                                      ),
                                      complement: Type.Optional(
                                        Type.String({
                                          description:
                                            'Complement to the shipping address, in case it applies.',
                                        }),
                                      ),
                                      country: Type.Optional(
                                        Type.String({
                                          description:
                                            'Three letter ISO code of the country of the shipping address.',
                                        }),
                                      ),
                                      geoCoordinates: Type.Optional(
                                        Type.Array(Type.Number(), {
                                          description:
                                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                        }),
                                      ),
                                      isDisposable: Type.Optional(
                                        Type.Boolean({
                                          description: 'Indicates whether address is disposable.',
                                        }),
                                      ),
                                      neighborhood: Type.Optional(
                                        Type.String({
                                          description: 'Neighborhood of the shipping address.',
                                        }),
                                      ),
                                      number: Type.Optional(
                                        Type.String({
                                          description:
                                            'Number of the building, house or apartment in the shipping address.',
                                        }),
                                      ),
                                      postalCode: Type.Optional(
                                        Type.String({ description: 'Postal code.' }),
                                      ),
                                      receiverName: Type.Optional(
                                        Type.String({
                                          description:
                                            'Name of the person who is going to receive the order.',
                                        }),
                                      ),
                                      reference: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description:
                                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      state: Type.Optional(
                                        Type.String({
                                          description: 'State of the shipping address.',
                                        }),
                                      ),
                                      street: Type.Optional(
                                        Type.String({
                                          description: 'Street of the shipping address.',
                                        }),
                                      ),
                                    }),
                                    {
                                      description:
                                        'Array with information on the available addresses for the order.',
                                    },
                                  ),
                                ),
                                logisticsInfo: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      addressId: Type.Optional(
                                        Type.String({ description: 'Address ID.' }),
                                      ),
                                      deliveryChannels: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            id: Type.Optional(
                                              Type.String({ description: 'Delivery channel ID.' }),
                                            ),
                                          }),
                                          { description: 'List of available delivery channels.' },
                                        ),
                                      ),
                                      itemId: Type.Optional(
                                        Type.String({ description: 'Item ID.' }),
                                      ),
                                      itemIndex: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Index corresponding to the position of the object in the `items` array.',
                                        }),
                                      ),
                                      selectedDeliveryChannel: Type.Optional(
                                        Type.String({
                                          description: 'Delivery channel selected by the customer.',
                                        }),
                                      ),
                                      selectedSla: Type.Optional(
                                        Type.String({
                                          description: 'SLA selected by the customer.',
                                        }),
                                      ),
                                      shipsTo: Type.Optional(
                                        Type.Array(
                                          Type.String({
                                            description: 'Three letter country code.',
                                          }),
                                          {
                                            description:
                                              'List of countries that the item may be shipped to.',
                                          },
                                        ),
                                      ),
                                      slas: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            deliveryChannel: Type.Optional(
                                              Type.String({ description: 'Delivery channel.' }),
                                            ),
                                            deliveryIds: Type.Optional(
                                              Type.Array(
                                                Type.Object({
                                                  courierId: Type.Optional(
                                                    Type.String({ description: 'Courier ID.' }),
                                                  ),
                                                  courierName: Type.Optional(
                                                    Type.String({ description: 'Courier name.' }),
                                                  ),
                                                  dockId: Type.Optional(
                                                    Type.String({ description: 'Warehouse ID.' }),
                                                  ),
                                                  quantity: Type.Optional(
                                                    Type.Integer({ description: 'Quantity.' }),
                                                  ),
                                                  warehouseId: Type.Optional(
                                                    Type.String({ description: 'Warehouse ID.' }),
                                                  ),
                                                }),
                                                { description: 'Information on each delivery ID.' },
                                              ),
                                            ),
                                            id: Type.Optional(
                                              Type.String({ description: 'SLA ID.' }),
                                            ),
                                            listPrice: Type.Optional(
                                              Type.Integer({ description: 'List price in cents.' }),
                                            ),
                                            lockTTL: Type.Optional(
                                              Type.String({
                                                description: 'Estimate date of delivery.',
                                              }),
                                            ),
                                            name: Type.Optional(
                                              Type.String({ description: 'SLA name.' }),
                                            ),
                                            pickupDistance: Type.Optional(
                                              Type.Integer({
                                                description: 'Pickup point distance.',
                                              }),
                                            ),
                                            pickupPointId: Type.Optional(
                                              Type.Union([
                                                Type.String({ description: 'Pickup point ID.' }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            pickupStoreInfo: Type.Optional(
                                              Type.Object(
                                                {
                                                  additionalInfo: Type.Optional(
                                                    Type.Union([
                                                      Type.String({
                                                        description: 'Additional information.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  address: Type.Optional(
                                                    Type.Union([
                                                      Type.Object(
                                                        {
                                                          addressType: Type.Optional(
                                                            Type.String({
                                                              description:
                                                                'Type of address. For example, `Residential` or `Pickup`.',
                                                            }),
                                                          ),
                                                          city: Type.Optional(
                                                            Type.String({
                                                              description:
                                                                'City of the shipping address.',
                                                            }),
                                                          ),
                                                          complement: Type.Optional(
                                                            Type.Union([
                                                              Type.String({
                                                                description:
                                                                  'Complement to the shipping address, in case it applies.',
                                                              }),
                                                              Type.Null(),
                                                            ]),
                                                          ),
                                                          country: Type.Optional(
                                                            Type.String({
                                                              description:
                                                                'Three letter ISO code of the country of the shipping address.',
                                                            }),
                                                          ),
                                                          geoCoordinates: Type.Optional(
                                                            Type.Array(Type.Number(), {
                                                              description:
                                                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                                            }),
                                                          ),
                                                          neighborhood: Type.Optional(
                                                            Type.String({
                                                              description:
                                                                'Neighborhood of the shipping address.',
                                                            }),
                                                          ),
                                                          number: Type.Optional(
                                                            Type.String({
                                                              description:
                                                                'Number of the building, house or apartment in the shipping address.',
                                                            }),
                                                          ),
                                                          postalCode: Type.Optional(
                                                            Type.String({
                                                              description: 'Postal code.',
                                                            }),
                                                          ),
                                                          reference: Type.Optional(
                                                            Type.Union([
                                                              Type.String({
                                                                description:
                                                                  'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                              }),
                                                              Type.Null(),
                                                            ]),
                                                          ),
                                                          state: Type.Optional(
                                                            Type.String({
                                                              description:
                                                                'State of the shipping address.',
                                                            }),
                                                          ),
                                                          street: Type.Optional(
                                                            Type.String({
                                                              description:
                                                                'Street of the shipping address.',
                                                            }),
                                                          ),
                                                        },
                                                        { description: 'Address information.' },
                                                      ),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  dockId: Type.Optional(
                                                    Type.Union([
                                                      Type.String({
                                                        description: 'Corresponding dock ID.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  friendlyName: Type.Optional(
                                                    Type.Union([
                                                      Type.String({
                                                        description: 'Friendly name.',
                                                      }),
                                                      Type.Null(),
                                                    ]),
                                                  ),
                                                  isPickupStore: Type.Optional(
                                                    Type.Boolean({
                                                      description:
                                                        'Indicates whether it is the pickup store.',
                                                    }),
                                                  ),
                                                },
                                                { description: 'Information on the pickup store.' },
                                              ),
                                            ),
                                            polygonName: Type.Optional(
                                              Type.Union([
                                                Type.String({ description: 'Polygon name.' }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            price: Type.Optional(
                                              Type.Integer({ description: 'Price in cents.' }),
                                            ),
                                            shippingEstimate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                                              }),
                                            ),
                                            shippingEstimateDate: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  description: 'Shipping estimate date.',
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                            tax: Type.Optional(
                                              Type.Integer({ description: 'Tax in cents.' }),
                                            ),
                                            transitTime: Type.Optional(
                                              Type.String({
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
                                selectedAddresses: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      addressId: Type.Optional(
                                        Type.String({ description: 'Address ID.' }),
                                      ),
                                      addressType: Type.Optional(
                                        Type.String({
                                          description:
                                            'Type of address. For example, `Residential` or `Pickup`.',
                                        }),
                                      ),
                                      city: Type.Optional(
                                        Type.String({
                                          description: 'City of the shipping address.',
                                        }),
                                      ),
                                      complement: Type.Optional(
                                        Type.String({
                                          description:
                                            'Complement to the shipping address, in case it applies.',
                                        }),
                                      ),
                                      country: Type.Optional(
                                        Type.String({
                                          description:
                                            'Three letter ISO code of the country of the shipping address.',
                                        }),
                                      ),
                                      geoCoordinates: Type.Optional(
                                        Type.Array(Type.Number(), {
                                          description:
                                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                        }),
                                      ),
                                      isDisposable: Type.Optional(
                                        Type.Boolean({
                                          description: 'Indicates whether address is disposable.',
                                        }),
                                      ),
                                      neighborhood: Type.Optional(
                                        Type.String({
                                          description: 'Neighborhood of the shipping address.',
                                        }),
                                      ),
                                      number: Type.Optional(
                                        Type.String({
                                          description:
                                            'Number of the building, house or apartment in the shipping address.',
                                        }),
                                      ),
                                      postalCode: Type.Optional(
                                        Type.String({ description: 'Postal code.' }),
                                      ),
                                      receiverName: Type.Optional(
                                        Type.String({
                                          description:
                                            'Name of the person who is going to receive the order.',
                                        }),
                                      ),
                                      reference: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description:
                                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      state: Type.Optional(
                                        Type.String({
                                          description: 'State of the shipping address.',
                                        }),
                                      ),
                                      street: Type.Optional(
                                        Type.String({
                                          description: 'Street of the shipping address.',
                                        }),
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
                          state: Type.Optional(
                            Type.Union([Type.String({ description: 'State.' }), Type.Null()]),
                          ),
                          storeId: Type.Optional(
                            Type.Union([Type.String({ description: 'Store ID.' }), Type.Null()]),
                          ),
                          timeZoneCreationDate: Type.Optional(
                            Type.String({ description: 'Time zone creation date.' }),
                          ),
                          timeZoneLastChange: Type.Optional(
                            Type.String({ description: 'Time zone last change.' }),
                          ),
                          totals: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(Type.String({ description: 'Total ID.' })),
                                name: Type.Optional(Type.String({ description: 'Total name.' })),
                                value: Type.Optional(Type.Integer({ description: 'Total value.' })),
                              }),
                              { description: 'Information on order totals.' },
                            ),
                          ),
                          userType: Type.Optional(Type.String({ description: 'User type.' })),
                          value: Type.Optional(
                            Type.Integer({ description: 'Value of the order.' }),
                          ),
                        }),
                        { description: 'Information on each of the orders created.' },
                      ),
                    ),
                    transactionData: Type.Optional(
                      Type.Object(
                        {
                          gatewayCallbackTemplatePath: Type.Optional(
                            Type.String({
                              description:
                                'Template of the gateway callback path, which may later be used to send information about the transaction.',
                            }),
                          ),
                          merchantTransactions: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.Optional(
                                  Type.String({ description: 'ID of the seller.' }),
                                ),
                                merchantName: Type.Optional(
                                  Type.String({
                                    description: 'Name of the merchant responsible for the sale.',
                                  }),
                                ),
                                payments: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      accountId: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Account ID.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      bin: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Payment bin.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      giftCardId: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Gift card ID.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      giftCardProvider: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Gift card provider.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      giftCardRedemptionCode: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description: 'Gift card redemption code.',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      paymentSystem: Type.Optional(
                                        Type.String({ description: 'Payment system.' }),
                                      ),
                                      referenceValue: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Reference value over which interests may be applied.',
                                        }),
                                      ),
                                      tokenId: Type.Optional(
                                        Type.Union([
                                          Type.String({ description: 'Token ID.' }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      value: Type.Optional(
                                        Type.Integer({
                                          description: 'Total value to be paid in this payment.',
                                        }),
                                      ),
                                    }),
                                    {
                                      description:
                                        'Information on each payment pertinent to the transaction.',
                                    },
                                  ),
                                ),
                                transactionId: Type.Optional(
                                  Type.String({
                                    description: 'ID of the transaction in the platform.',
                                  }),
                                ),
                              }),
                              { description: 'Information on each merchant transaction.' },
                            ),
                          ),
                          receiverUri: Type.Optional(Type.String({ description: 'Receiver URI.' })),
                        },
                        {
                          description:
                            'Information on each transaction pertinent to the order placed.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Place order',
      tags: ['Order placement'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                Type.String({
                  description: "Customer's phone number.",
                  default: '+55110988887777',
                }),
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
                        Type.String({
                          description: 'Service identifier.',
                          examples: ['id-example'],
                        }),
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
                        Type.String({
                          description: 'Attachment name.',
                          examples: ['name-example'],
                        }),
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
            {
              description: "Array of objects containing information on each of the order's items.",
            },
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
                        description:
                          'Three letter ISO code of the country of the shipping address.',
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
                            Type.Integer({
                              description: 'Delivery window list price.',
                              default: 0,
                            }),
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
                  {
                    description: 'Array of objects containing logistics information of each item.',
                  },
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/pickup-points',
    describeRoute({
      description:
        'Retrieves information on pickup points close to a given location determined by geocoordinates or postal code.\n\r\n\rThe pickup points returned are not necessarily all active ones. Make sure to validate the information consumed by integrations.',
      operationId: 'ListPickupPpointsByLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                items: [
                  {
                    distance: 0.8469786518616546,
                    pickupPoint: {
                      additionalInfo: null,
                      address: {
                        addressId: 'physical-store-02',
                        addressType: 'pickup',
                        city: 'Rio de Janeiro',
                        complement: '',
                        country: 'BRA',
                        geoCoordinates: [-47.924747467041016, -15.832582473754883],
                        isDisposable: true,
                        neighborhood: 'Botafogo',
                        number: '132',
                        postalCode: '23450-070',
                        receiverName: null,
                        reference: null,
                        state: 'RJ',
                        street: 'Praia de Botafogo',
                      },
                      businessHours: [
                        { ClosingTime: '23:59:00', DayOfWeek: 0, OpeningTime: '00:00:00' },
                        { ClosingTime: '23:59:00', DayOfWeek: 1, OpeningTime: '00:00:00' },
                        { ClosingTime: '23:59:00', DayOfWeek: 2, OpeningTime: '00:00:00' },
                        { ClosingTime: '23:59:00', DayOfWeek: 3, OpeningTime: '00:00:00' },
                        { ClosingTime: '23:50:00', DayOfWeek: 4, OpeningTime: '00:00:00' },
                        { ClosingTime: '23:59:00', DayOfWeek: 5, OpeningTime: '00:00:00' },
                        { ClosingTime: '23:59:00', DayOfWeek: 6, OpeningTime: '00:00:00' },
                      ],
                      friendlyName: 'physical-store-02',
                      id: '02_Physical',
                    },
                  },
                ],
                paging: { page: 1, pageSize: 30, pages: 1, total: 1 },
              },
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'List pickup points by location',
      tags: ['Fulfillment'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/postal-code/:countryCode/:postalCode',
    describeRoute({
      description:
        'Retrieves address information for a given postal code and country.\r\n\r\nThis request can be used to implement auto complete functionality when a customer needs to fill in an address.',
      operationId: 'GetAddressByPostalCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                city: 'Rio de Janeiro',
                complement: '',
                country: 'BRA',
                geoCoordinates: [],
                neighborhood: 'My neighborhood',
                number: '',
                postalCode: '12345000',
                reference: '',
                state: 'RJ',
                street: 'My street',
              },
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Get address by postal code',
      tags: ['Fulfillment'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          countryCode: Type.Optional(Type.String({ default: 'BRA' })),
          postalCode: Type.Optional(Type.String({ default: '1234000' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/profiles',
    describeRoute({
      deprecated: false,
      description:
        "Retrieve a client's profile information by providing an email address.\n\r\n\rIf the response body fields are empty, the following situations may have occurred:\n\r\n\r1. There is no client registered with the email address provided in your store, or;\n\r2. Client profile is invalid or incomplete. For more information, see [SmartCheckout - Customer information automatic fill-in](https://help.vtex.com/en/tutorial/smartcheckout-customer-information-automatic-fill-in--2Nuu3xAFzdhIzJIldAdtan).\r\n\r\n>⚠️ The authentication of this endpoint can change depending on the customer context. If you are consulting information from a customer with a complete profile on the store, the response will return the customer's data masked. You can only access the customer data with an authenticated request.",
      operationId: 'GetClientProfileByEmail',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                availableAccounts: [],
                availableAddresses: [
                  {
                    addressId: '666c2e830bd9474ab6f6cc53fb6dd2d2',
                    addressType: 'residential',
                    city: 'Metropolis',
                    complement: null,
                    country: 'USA',
                    geoCoordinates: [-47.924747467041016, -15.832582473754883],
                    isDisposable: false,
                    neighborhood: 'My neighborhood',
                    number: '123',
                    postalCode: '12345-000',
                    receiverName: 'Clark Kent',
                    reference: null,
                    state: 'NY',
                    street: 'My street',
                  },
                ],
                isComplete: true,
                profileProvider: 'VTEX',
                userProfile: {
                  corporateDocument: null,
                  corporateName: null,
                  corporatePhone: null,
                  customerClass: null,
                  document: '12345678900',
                  documentType: 'cpf',
                  email: 'clark.kent@example.com',
                  firstName: 'Clark',
                  isCorporate: false,
                  lastName: 'Kent',
                  phone: '+556199999999',
                  profileCompleteOnLoading: null,
                  profileErrorOnLoading: null,
                  stateInscription: null,
                  tradeName: null,
                },
                userProfileId: 'fb542e51-5488-4c34-8d17-ed8fcf597a94',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    availableAccounts: Type.Optional(
                      Type.Array(Type.String(), { description: 'Available accounts.' }),
                    ),
                    availableAddresses: Type.Optional(
                      Type.Array(
                        Type.Object({
                          addressId: Type.Optional(Type.String({ description: 'Address ID.' })),
                          addressType: Type.Optional(Type.String({ description: 'Address type.' })),
                          city: Type.Optional(Type.String({ description: 'City of the address.' })),
                          complement: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Complement to the address.' }),
                              Type.Null(),
                            ]),
                          ),
                          country: Type.Optional(
                            Type.String({
                              description: 'Country of the address. ISO three-letter code.',
                            }),
                          ),
                          geoCoordinates: Type.Optional(
                            Type.Array(Type.Number(), {
                              description:
                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                            }),
                          ),
                          isDisposable: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether address is disposable.',
                            }),
                          ),
                          neighborhood: Type.Optional(
                            Type.String({ description: 'Neighborhood of the address.' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'Number of the address.' }),
                          ),
                          receiverName: Type.Optional(
                            Type.String({ description: 'Name of the receiver.' }),
                          ),
                          reference: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Reference that may help in the location of the address.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          state: Type.Optional(
                            Type.String({ description: 'State of the address.' }),
                          ),
                          street: Type.Optional(
                            Type.String({ description: 'Street of the address.' }),
                          ),
                        }),
                        { description: 'Information on each available address.' },
                      ),
                    ),
                    isComplete: Type.Optional(
                      Type.Boolean({
                        description: 'Indicates whether customer profile is complete.',
                      }),
                    ),
                    profileProvider: Type.Optional(
                      Type.String({ description: 'Profile provider.' }),
                    ),
                    userProfile: Type.Optional(
                      Type.Object(
                        {
                          corporateDocument: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Document. Used for corporate clients.' }),
                              Type.Null(),
                            ]),
                          ),
                          corporateName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Name of the company. Used for corporate clients.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          corporatePhone: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Telephone number. Used for corporate clients.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          customerClass: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Customer class.' }),
                              Type.Null(),
                            ]),
                          ),
                          document: Type.Optional(Type.String({ description: 'Document.' })),
                          documentType: Type.Optional(
                            Type.String({ description: 'Document type.' }),
                          ),
                          email: Type.Optional(Type.String({ description: 'Email address.' })),
                          firstName: Type.Optional(Type.String({ description: 'First name.' })),
                          isCorporate: Type.Optional(
                            Type.Boolean({
                              description: 'Indicates whether client is corporate.',
                              default: false,
                            }),
                          ),
                          lastName: Type.Optional(Type.String({ description: 'Last name.' })),
                          phone: Type.Optional(Type.String({ description: 'Telephone number.' })),
                          profileCompleteOnLoading: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Profile complete when loading.' }),
                              Type.Null(),
                            ]),
                          ),
                          profileErrorOnLoading: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'Profile error when loading.' }),
                              Type.Null(),
                            ]),
                          ),
                          stateInscription: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'State inscription. Used for corporate clients.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          tradeName: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Trade name. Used for corporate clients.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        },
                        { description: 'Customer profile information.' },
                      ),
                    ),
                    userProfileId: Type.Optional(
                      Type.String({
                        description: 'Unique ID associated with the customer profile.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Get client profile by email',
      tags: ['Cart attachments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ default: 'clark.kent@examplemail.com' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pub/regions/:regionId',
    describeRoute({
      description:
        'Retrieve a list of sellers that cater to a specific region or address, according to your set up of our [regionalization feature](https://help.vtex.com/en/tutorial/setting-up-price-and-availability-of-skus-by-region--12ne58BmvYsYuGsimmugoc#). Learn more about [Region v2](https://developers.vtex.com/vtex-developer-docs/changelog/region-v2).\n\r\n\rTo access the list of sellers, you must choose one of the following methods:\n\r\n\r1. Send the identification of the list of sellers (`regionId`) as a path parameter through the URL. Or;\n\r2. Send the `country` (3-digit ISO code) and at least one of the two values (`postal Code` or `geo Coordinates`) as query parameters through the URL. For this method, it is also allowed to send both values (`postalCode` or `geoCoordinates`) in the same request.',
      operationId: 'GetSellersByRegion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                id: 'v2.1BB18CE648B5111D0933734ED83EC783',
                sellers: [
                  { id: 'abacaba', logo: null, name: 'Abacaba Store' },
                  { id: 'abacaba2', logo: null, name: 'Abacaba VTEX Outlet' },
                  { id: 'abacaba3', logo: null, name: 'Abacaba VTEX Mall' },
                ],
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.String({ description: 'Region ID.' })),
                    sellers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'Seller ID.' })),
                          logo: Type.Optional(
                            Type.Union([Type.String({ description: 'Seller logo.' }), Type.Null()]),
                          ),
                          name: Type.Optional(Type.String({ description: 'Seller name.' })),
                        }),
                        {
                          description:
                            'Array with information on each seller retrieved for the given region.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      security: [],
      summary: 'Get sellers by region or address',
      tags: ['Region'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          regionId: Type.String({ examples: ['v2.1BB18CE648B5111D0933734ED83EC783'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/orderForm',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves the settings that are currently applied to every orderForm in the account.\n\r\n\rThese settings are defined by the request [Update orderForm configuration](https://developers.vtex.com/reference/configuration#updateorderformconfiguration).\n\r\n\rAlways use this request to retrieve the current configuration before performing an update. By doing so you ensure that you are modifying only the properties you want.',
      operationId: 'GetorderFormconfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                allowManualPrice: true,
                allowMultipleDeliveries: false,
                apps: [{ fields: ['name', 'age'], id: 'abcd', major: 1 }],
                decimalDigitsPrecision: 2,
                maskFirstPurchaseData: null,
                maxNumberOfWhiteLabelSellers: null,
                minimumQuantityAccumulatedForItems: 1,
                minimumValueAccumulated: null,
                paymentConfiguration: {
                  allowInstallmentsMerge: null,
                  blockPaymentSession: null,
                  requiresAuthenticationForPreAuthorizedPaymentOption: false,
                },
                recaptchaValidation: 'vtexCriteria',
                taxConfiguration: null,
              },
              schema: {},
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get orderForm configuration',
      tags: ['Configuration'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/orderForm',
    describeRoute({
      deprecated: false,
      description:
        'Determines settings that will apply to every orderForm in the account.\n\r\n\rFor example, if you create an app using this request, every orderForm of this account will have the custom fields created though it.\n\r\n\r**Important**: always retrieve the current configuration before performing an update to ensure that you are modifying only the properties you want. Otherwise, old values can be overwritten. To retrieve the current configuration, use the request [Get orderForm configuration](https://developers.vtex.com/reference#getorderformconfiguration).',
      operationId: 'UpdateorderFormconfiguration',
      responses: { '204': { description: '', headers: {} } },
      summary: 'Update orderForm configuration',
      tags: ['Configuration'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateorderFormconfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rThe default period for this window is of 2 days, but it can be configured by the request Update window to change seller.',
      operationId: 'GetWindowToChangeSeller',
      responses: { '200': { content: { 'text/plain': { example: '2' } }, description: 'OK' } },
      summary: 'Get window to change seller',
      tags: ['Configuration'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/checkout/pvt/configuration/window-to-change-seller',
    describeRoute({
      deprecated: false,
      description:
        'Updates a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rIt is possible to check the current window using the request Get window to change seller.',
      operationId: 'UpdateWindowToChangeSeller',
      responses: { '201': { description: 'Created', headers: {} } },
      summary: 'Update window to change seller',
      tags: ['Configuration'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WaitingTimeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
