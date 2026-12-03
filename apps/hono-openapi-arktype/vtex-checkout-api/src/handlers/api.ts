import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
                type({
                  'error?': type({
                    'code?': type('string').describe('Error code.'),
                    'exception?': type('string | null').describe('Error exception.'),
                    'message?': type('string').describe('Error message.'),
                  }).describe('Information on the error.'),
                  'operationId?': type('string').describe('Operation ID.'),
                }),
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
    validator('param', type({ orderGroup: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string', cookie: 'string' })),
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
      type({
        'forceNewCart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('param', type({ orderFormId: 'string' })),
    validator(
      'query',
      type({
        'refreshOutdatedData?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
                type({
                  'salesAssociateId?': type('string').describe(
                    'Sales Associate (Seller) identification code.',
                  ),
                }),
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
                type({
                  'allowManualPrice?': type('boolean').describe(
                    'Permission to modify item price manually.',
                  ),
                  'availableAccounts?': type('string[]').describe('Available accounts.'),
                  'availableAddresses?': type(
                    type({
                      'addressId?': type('string').describe('Address ID.'),
                      'addressType?': type('string').describe('Address type.'),
                      'city?': type('string').describe('City of the address.'),
                      'complement?': type('string | null').describe('Complement to the address.'),
                      'country?': type('string').describe(
                        'Country of the address. ISO three-letter code.',
                      ),
                      'geoCoordinates?': type('number[]').describe(
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      ),
                      'isDisposable?': type('boolean').describe(
                        'Indicates whether address is disposable.',
                      ),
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
                    'locale?': type('string').describe(
                      "Client's locale. Examples: `pt-BR` and `en-US`.",
                    ),
                    'optinNewsLetter?': type('boolean').describe(
                      '`true` if the client opted to receive newsletter from the store.',
                    ),
                  }).describe(
                    'Object containing preferences from the client who placed the order.',
                  ),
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
                  'commercialConditionData?': type(type({}))
                    .or('null')
                    .describe('Object containing commercial condition information.'),
                  'customData?': type(type({}))
                    .or('null')
                    .describe('Customer additional information.'),
                  'giftRegistryData?': type(type({}))
                    .or('null')
                    .describe('Gift registry list information.'),
                  'hooksData?': type(type({})).or('null').describe('Hooks information.'),
                  'ignoreProfileData?': type('boolean').describe('Ignore customer profile data.'),
                  'invoiceData?': type(type({}))
                    .or('null')
                    .describe("Object containing information pertinent to the order's invoice."),
                  'isCheckedIn?': type('boolean').describe(
                    'Indicates whether order is checked in.',
                  ),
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
                      'manualPrice?':
                        type('number.integer | null').describe('Manual price in cents.'),
                      'manualPriceAppliedBy?': type('string | null').describe(
                        'User that applied the manual price, if that is the case.',
                      ),
                      'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
                      'measurementUnit?': type('string').describe('Measurement unit'),
                      'modalType?': type('string | null').describe('Modal type.'),
                      'name?': type('string').describe('Product name.'),
                      'parentAssemblyBinding?': type('string | null').describe(
                        'Parent assembly binding.',
                      ),
                      'parentItemIndex?':
                        type('number.integer | null').describe('Parent item index.'),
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
                      'priceValidUntil?': type('string').describe(
                        'Price expiration date and time.',
                      ),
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
                    'ascending?': type('boolean').describe(
                      'Indicates whether the ordering is ascending.',
                    ),
                    'criteria?': type('string').describe(
                      'Criteria adopted to order the items in the list.',
                    ),
                  }).describe(
                    'Object containing information about the ordering of items within the orderForm.',
                  ),
                  'loggedIn?': type('boolean').describe(
                    'Indicates whether the user is logged into the store.',
                  ),
                  'marketingData?': type({
                    'coupon?': type('string').describe(
                      'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                    ),
                    'utmCampaign?': type('string | null').describe('UTM campaign.'),
                    'utmMedium?': type('string | null').describe('UTM medium.'),
                    'utmSource?': type('string | null').describe('UTM source.'),
                    'utmiCampaign?': type('string | null').describe(
                      'utmi_campaign (internal utm).',
                    ),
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
                        'inUse?': type('boolean').describe(
                          'Indicates whether gift card is in use.',
                        ),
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
                        'isActive?': type('boolean').describe(
                          'Indicates whether transaction is active.',
                        ),
                        'merchantName?': type('string').describe('Merchant name.'),
                        'payments?': type(
                          type({
                            'accountId?': type('string').describe('Account ID.'),
                            'bin?': type('string').describe('Bin.'),
                            'installments?':
                              type('number.integer').describe('Number of installments.'),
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
                      'isDisposable?': type('boolean').describe(
                        'Indicates whether address is disposable.',
                      ),
                      'neighborhood?': type('string').describe(
                        'Neighborhood of the shipping address.',
                      ),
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
                        'neighborhood?': type('string').describe(
                          'Neighborhood of the shipping address.',
                        ),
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
                            'pickupDistance?':
                              type('number.integer').describe('Pickup point distance.'),
                            'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                            'pickupStoreInfo?': type({
                              'additionalInfo?':
                                type('string | null').describe('Additional information.'),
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
                                  'state?': type('string').describe(
                                    'State of the shipping address.',
                                  ),
                                  'street?': type('string').describe(
                                    'Street of the shipping address.',
                                  ),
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
                        'neighborhood?': type('string').describe(
                          'Neighborhood of the shipping address.',
                        ),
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
                  'subscriptionData?': type(type({}))
                    .or('null')
                    .describe('Subscription information.'),
                  'totalizers?': type('unknown[]').describe(
                    'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                  ),
                  'userProfileId?': type('string').describe(
                    'Unique ID associated with the customer profile.',
                  ),
                  'userType?': type('string | null').describe('User type.'),
                  'value?': type('number.integer').describe(
                    'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                  ),
                }),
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    validator('param', type({ orderFormId: 'string', appId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type('unknown').describe('Here you must add the pairs of Field Name and Field Value.'),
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
    validator('param', type({ orderFormId: 'string', appId: 'string', appFieldName: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SetsinglecustomfieldvalueRequestSchema),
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
    validator('param', type({ orderFormId: 'string', appId: 'string', appFieldName: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('param', type({ orderFormId: 'string' })),
    validator(
      'query',
      type({
        paymentSystem: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type({
                  'allowManualPrice?': type('boolean').describe(
                    'Permission to modify item price manually.',
                  ),
                  'availableAccounts?': type('string[]').describe('Available accounts.'),
                  'availableAddresses?': type(
                    type({
                      'addressId?': type('string').describe('Address ID.'),
                      'addressType?': type('string').describe('Address type.'),
                      'city?': type('string').describe('City of the address.'),
                      'complement?': type('string | null').describe('Complement to the address.'),
                      'country?': type('string').describe(
                        'Country of the address. ISO three-letter code.',
                      ),
                      'geoCoordinates?': type('number[]').describe(
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      ),
                      'isDisposable?': type('boolean').describe(
                        'Indicates whether address is disposable.',
                      ),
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
                    'locale?': type('string').describe(
                      "Client's locale. Examples: `pt-BR` and `en-US`.",
                    ),
                    'optinNewsLetter?': type('boolean').describe(
                      '`true` if the client opted to receive newsletter from the store.',
                    ),
                  }).describe(
                    'Object containing preferences from the client who placed the order.',
                  ),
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
                  'commercialConditionData?': type(type({}))
                    .or('null')
                    .describe('Object containing commercial condition information.'),
                  'customData?': type(type({}))
                    .or('null')
                    .describe('Customer additional information.'),
                  'giftRegistryData?': type(type({}))
                    .or('null')
                    .describe('Gift registry list information.'),
                  'hooksData?': type(type({})).or('null').describe('Hooks information.'),
                  'ignoreProfileData?': type('boolean').describe('Ignore customer profile data.'),
                  'invoiceData?': type(type({}))
                    .or('null')
                    .describe("Object containing information pertinent to the order's invoice."),
                  'isCheckedIn?': type('boolean').describe(
                    'Indicates whether order is checked in.',
                  ),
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
                        .describe(
                          'Information on services sold along with the SKU. Example: a gift package.',
                        ),
                      'detailUrl?': type('string').describe('Detail URL.'),
                      'ean?': type('string | null').describe('European Article Number.'),
                      'id?': type('string').describe('ID of the item.'),
                      'imageUrl?': type('string').describe('Image URL.'),
                      'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
                      'listPrice?': type('number.integer').describe('List price in cents.'),
                      'manualPrice?':
                        type('number.integer | null').describe('Manual price in cents.'),
                      'manualPriceAppliedBy?': type('string | null').describe(
                        'User that applied the manual price, if that is the case.',
                      ),
                      'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
                      'measurementUnit?': type('string').describe('Measurement unit.'),
                      'modalType?': type('string | null').describe('Modal type.'),
                      'name?': type('string').describe('Product name.'),
                      'parentAssemblyBinding?': type('string | null').describe(
                        'Parent assembly binding.',
                      ),
                      'parentItemIndex?':
                        type('number.integer | null').describe('Parent item index.'),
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
                      'priceValidUntil?': type('string').describe(
                        'Price expiration date and time.',
                      ),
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
                    'ascending?': type('boolean').describe(
                      'Indicates whether the ordering is ascending.',
                    ),
                    'criteria?': type('string').describe(
                      'Criteria adopted to order the items in the list.',
                    ),
                  }).describe(
                    'Object containing information about the ordering of items within the orderForm.',
                  ),
                  'loggedIn?': type('boolean').describe(
                    'Indicates whether the user is logged into the store.',
                  ),
                  'marketingData?': type({
                    'coupon?': type('string').describe(
                      'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                    ),
                    'utmCampaign?': type('string').describe('UTM campaign'),
                    'utmMedium?': type('string').describe('UTM medium.'),
                    'utmSource?': type('string').describe('UTM source.'),
                    'utmiCampaign?': type('string | null').describe(
                      'utmi_campaign (internal utm).',
                    ),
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
                        'inUse?': type('boolean').describe(
                          'Indicates whether gift card is in use.',
                        ),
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
                        'isActive?': type('boolean').describe(
                          'Indicates whether transaction is active.',
                        ),
                        'merchantName?': type('string').describe('Merchant name.'),
                        'payments?': type(
                          type({
                            'accountId?': type('string').describe('Account ID.'),
                            'bin?': type('string').describe('Bin.'),
                            'installments?':
                              type('number.integer').describe('Number of installments.'),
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
                      'isDisposable?': type('boolean').describe(
                        'Indicates whether address is disposable.',
                      ),
                      'neighborhood?': type('string').describe(
                        'Neighborhood of the shipping address.',
                      ),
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
                        'neighborhood?': type('string').describe(
                          'Neighborhood of the shipping address.',
                        ),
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
                            'pickupDistance?':
                              type('number.integer').describe('Pickup point distance.'),
                            'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                            'pickupStoreInfo?': type({
                              'additionalInfo?':
                                type('string | null').describe('Additional information.'),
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
                                  'state?': type('string').describe(
                                    'State of the shipping address.',
                                  ),
                                  'street?': type('string').describe(
                                    'Street of the shipping address.',
                                  ),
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
                        'neighborhood?': type('string').describe(
                          'Neighborhood of the shipping address.',
                        ),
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
                  'subscriptionData?': type(type({}))
                    .or('null')
                    .describe('Subscription information.'),
                  'totalizers?': type('unknown[]').describe(
                    'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                  ),
                  'userProfileId?': type('string').describe(
                    'Unique ID associated with the customer profile.',
                  ),
                  'userType?': type('string | null').describe('User type.'),
                  'value?': type('number.integer').describe(
                    'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                  ),
                }),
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
    validator('param', type({ orderFormId: 'string' })),
    validator(
      'query',
      type({
        'allowedOutdatedData?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
              schema: resolver(type({})),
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', type({}).describe('This object must be empty.')),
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
                type({
                  'allowManualPrice?': type('boolean').describe(
                    'Permission to modify item price manually.',
                  ),
                  'availableAccounts?': type('string[]').describe('Available accounts.'),
                  'availableAddresses?': type(
                    type({
                      'addressId?': type('string').describe('Address ID.'),
                      'addressType?': type('string').describe('Address type.'),
                      'city?': type('string').describe('City of the address.'),
                      'complement?': type('string | null').describe('Complement to the address.'),
                      'country?': type('string').describe(
                        'Country of the address. ISO three-letter code.',
                      ),
                      'geoCoordinates?': type('string[]').describe(
                        'List with the two geocoordinates.',
                      ),
                      'isDisposable?': type('boolean').describe(
                        'Indicates whether address is disposable.',
                      ),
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
                    'locale?': type('string').describe(
                      "Client's locale. Examples: `pt-BR` and `en-US`.",
                    ),
                    'optinNewsLetter?': type('boolean').describe(
                      '`true` if the client opted to receive newsletter from the store.',
                    ),
                  }).describe(
                    'Object containing preferences from the client who placed the order.',
                  ),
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
                  'commercialConditionData?': type(type({}))
                    .or('null')
                    .describe('Object containing commercial condition information.'),
                  'customData?': type(type({}))
                    .or('null')
                    .describe('Customer additional information.'),
                  'giftRegistryData?': type(type({}))
                    .or('null')
                    .describe('Gift registry list information.'),
                  'hooksData?': type(type({})).or('null').describe('Hooks information.'),
                  'ignoreProfileData?': type('boolean').describe('Ignore customer profile data.'),
                  'invoiceData?': type(type({}))
                    .or('null')
                    .describe("Object containing information pertinent to the order's invoice."),
                  'isCheckedIn?': type('boolean').describe(
                    'Indicates whether order is checked in.',
                  ),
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
                        .describe(
                          'Information on services sold along with the SKU. Example: a gift package.',
                        ),
                      'detailUrl?': type('string').describe('Detail URL.'),
                      'ean?': type('string | null').describe('European Article Number.'),
                      'id?': type('string').describe('ID of the item.'),
                      'imageUrl?': type('string').describe('Image URL.'),
                      'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
                      'listPrice?': type('number.integer').describe('List price in cents.'),
                      'manualPrice?':
                        type('number.integer | null').describe('Manual price in cents.'),
                      'manualPriceAppliedBy?': type('string | null').describe(
                        'User that applied the manual price, if that is the case.',
                      ),
                      'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
                      'measurementUnit?': type('string').describe('Measurement unit.'),
                      'modalType?': type('string | null').describe('Modal type.'),
                      'name?': type('string').describe('Product name.'),
                      'parentAssemblyBinding?': type('string | null').describe(
                        'Parent assembly binding.',
                      ),
                      'parentItemIndex?':
                        type('number.integer | null').describe('Parent item index.'),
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
                      'priceValidUntil?': type('string').describe(
                        'Price expiration date and time.',
                      ),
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
                    'ascending?': type('boolean').describe(
                      'Indicates whether the ordering is ascending.',
                    ),
                    'criteria?': type('string').describe(
                      'Criteria adopted to order the items in the list.',
                    ),
                  }).describe(
                    'Object containing information about the ordering of items within the `orderForm`.',
                  ),
                  'loggedIn?': type('boolean').describe(
                    'Indicates whether the user is logged into the store.',
                  ),
                  'marketingData?': type({
                    'coupon?': type('string').describe(
                      'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                    ),
                    'utmCampaign?': type('string').describe('UTM campaign'),
                    'utmMedium?': type('string').describe('UTM medium.'),
                    'utmSource?': type('string').describe('UTM source.'),
                    'utmiCampaign?': type('string | null').describe(
                      'utmi_campaign (internal utm).',
                    ),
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
                        'inUse?': type('boolean').describe(
                          'Indicates whether gift card is in use.',
                        ),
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
                        'isActive?': type('boolean').describe(
                          'Indicates whether transaction is active.',
                        ),
                        'merchantName?': type('string').describe('Merchant name.'),
                        'payments?': type(
                          type({
                            'accountId?': type('string').describe('Account ID.'),
                            'bin?': type('string').describe('Bin.'),
                            'installments?':
                              type('number.integer').describe('Number of installments.'),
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
                      'isDisposable?': type('boolean').describe(
                        'Indicates whether address is disposable.',
                      ),
                      'neighborhood?': type('string').describe(
                        'Neighborhood of the shipping address.',
                      ),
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
                        'isDisposable?': type('boolean').describe(
                          'Indicates whether address is disposable.',
                        ),
                        'neighborhood?': type('string').describe(
                          'Neighborhood of the shipping address.',
                        ),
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
                            'pickupDistance?':
                              type('number.integer').describe('Pickup point distance.'),
                            'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                            'pickupStoreInfo?': type({
                              'additionalInfo?':
                                type('string | null').describe('Additional information.'),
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
                                  'state?': type('string').describe(
                                    'State of the shipping address.',
                                  ),
                                  'street?': type('string').describe(
                                    'Street of the shipping address.',
                                  ),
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
                        'isDisposable?': type('boolean').describe(
                          'Indicates whether address is disposable.',
                        ),
                        'neighborhood?': type('string').describe(
                          'Neighborhood of the shipping address.',
                        ),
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
                  'subscriptionData?': type(type({}))
                    .or('null')
                    .describe('Subscription information.'),
                  'totalizers?': type('unknown[]').describe(
                    'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                  ),
                  'userProfileId?': type('string').describe(
                    'Unique ID associated with the customer profile.',
                  ),
                  'userType?': type('string | null').describe('User type.'),
                  'value?': type('number.integer').describe(
                    'Total value of the order without separating cents. For example, $24.99 is represented as `2499`.',
                  ),
                }),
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
    validator('param', type({ orderFormId: 'string' })),
    validator(
      'query',
      type({
        'allowedOutdatedData?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    validator('param', type({ orderFormId: 'string', itemIndex: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', PriceChangeRequestSchema),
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
                type({
                  'allowManualPrice?': type('boolean').describe(
                    'Permission to modify item price manually.',
                  ),
                  'availableAccounts?': type('string[]').describe('Available accounts.'),
                  'availableAddresses?': type(
                    type({
                      'addressId?': type('string').describe('Address ID.'),
                      'addressType?': type('string').describe('Address type.'),
                      'city?': type('string').describe('City of the address.'),
                      'complement?': type('string | null').describe('Complement to the address.'),
                      'country?': type('string').describe(
                        'Country of the address. ISO three-letter code.',
                      ),
                      'geoCoordinates?': type('number[]').describe(
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      ),
                      'isDisposable?': type('boolean').describe(
                        'Indicates whether address is disposable.',
                      ),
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
                    'locale?': type('string').describe(
                      "Client's locale. Examples: `pt-BR` and `en-US`.",
                    ),
                    'optinNewsLetter?': type('boolean').describe(
                      '`true` if the client opted to receive newsletter from the store.',
                    ),
                  }).describe(
                    'Object containing preferences from the client who placed the order.',
                  ),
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
                  'commercialConditionData?': type(type({}))
                    .or('null')
                    .describe('Object containing commercial condition information.'),
                  'customData?': type(type({}))
                    .or('null')
                    .describe('Customer additional information.'),
                  'giftRegistryData?': type(type({}))
                    .or('null')
                    .describe('Gift registry list information.'),
                  'hooksData?': type(type({})).or('null').describe('Hooks information.'),
                  'ignoreProfileData?': type('boolean').describe('Ignore customer profile data.'),
                  'invoiceData?': type(type({}))
                    .or('null')
                    .describe("Object containing information pertinent to the order's invoice."),
                  'isCheckedIn?': type('boolean').describe(
                    'Indicates whether order is checked in.',
                  ),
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
                        .describe(
                          'Information on services sold along with the SKU. Example: a gift package.',
                        ),
                      'detailUrl?': type('string').describe('Detail URL.'),
                      'ean?': type('string | null').describe('European Article Number.'),
                      'id?': type('string').describe('ID of the item.'),
                      'imageUrl?': type('string').describe('Image URL.'),
                      'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
                      'listPrice?': type('number.integer').describe('List price in cents.'),
                      'manualPrice?':
                        type('number.integer | null').describe('Manual price in cents.'),
                      'manualPriceAppliedBy?': type('string | null').describe(
                        'User that applied the manual price, if that is the case.',
                      ),
                      'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
                      'measurementUnit?': type('string').describe('Measurement unit.'),
                      'modalType?': type('string | null').describe('Modal type.'),
                      'name?': type('string').describe('Product name.'),
                      'parentAssemblyBinding?': type('string | null').describe(
                        'Parent assembly binding.',
                      ),
                      'parentItemIndex?':
                        type('number.integer | null').describe('Parent item index.'),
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
                      'priceValidUntil?': type('string').describe(
                        'Price expiration date and time.',
                      ),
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
                    'ascending?': type('boolean').describe(
                      'Indicates whether the ordering is ascending.',
                    ),
                    'criteria?': type('string').describe(
                      'Criteria adopted to order the items in the list.',
                    ),
                  }).describe(
                    'Object containing information about the ordering of items within the orderForm.',
                  ),
                  'loggedIn?': type('boolean').describe(
                    'Indicates whether the user is logged into the store.',
                  ),
                  'marketingData?': type({
                    'coupon?': type('string').describe(
                      'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                    ),
                    'utmCampaign?': type('string').describe('UTM campaign'),
                    'utmMedium?': type('string').describe('UTM medium.'),
                    'utmSource?': type('string').describe('UTM source.'),
                    'utmiCampaign?': type('string | null').describe(
                      'utmi_campaign (internal utm).',
                    ),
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
                        'inUse?': type('boolean').describe(
                          'Indicates whether gift card is in use.',
                        ),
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
                        'isActive?': type('boolean').describe(
                          'Indicates whether transaction is active.',
                        ),
                        'merchantName?': type('string').describe('Merchant name.'),
                        'payments?': type(
                          type({
                            'accountId?': type('string').describe('Account ID.'),
                            'bin?': type('string').describe('Bin.'),
                            'installments?':
                              type('number.integer').describe('Number of installments.'),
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
                      'isDisposable?': type('boolean').describe(
                        'Indicates whether address is disposable.',
                      ),
                      'neighborhood?': type('string').describe(
                        'Neighborhood of the shipping address.',
                      ),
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
                        'neighborhood?': type('string').describe(
                          'Neighborhood of the shipping address.',
                        ),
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
                            'pickupDistance?':
                              type('number.integer').describe('Pickup point distance.'),
                            'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                            'pickupStoreInfo?': type({
                              'additionalInfo?':
                                type('string | null').describe('Additional information.'),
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
                                  'state?': type('string').describe(
                                    'State of the shipping address.',
                                  ),
                                  'street?': type('string').describe(
                                    'Street of the shipping address.',
                                  ),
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
                        'neighborhood?': type('string').describe(
                          'Neighborhood of the shipping address.',
                        ),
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
                  'subscriptionData?': type(type({}))
                    .or('null')
                    .describe('Subscription information.'),
                  'totalizers?': type('unknown[]').describe(
                    'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                  ),
                  'userProfileId?': type('string').describe(
                    'Unique ID associated with the customer profile.',
                  ),
                  'userType?': type('string | null').describe('User type.'),
                  'value?': type('number.integer').describe(
                    'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                  ),
                }),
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', type({}).describe('This object must be empty.')),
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
              schema: resolver(type({})),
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
    validator('param', type({ orderFormId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
                type({
                  'country?': type('string').describe(
                    'Three letter ISO code of the country of the shipping address.',
                  ),
                  'items?': type(
                    type({
                      'availability?': type('string').describe('Availability.'),
                      'id?': type('string').describe('ID of the item.'),
                      'listPrice?': type('number.integer').describe('List price in cents.'),
                      'measurementUnit?': type('string').describe('Measurement unit.'),
                      'offerings?': type('unknown[]').describe(
                        'Array containing offering information.',
                      ),
                      'parentAssemblyBinding?': type('string | null').describe(
                        'Parent assembly binding.',
                      ),
                      'parentItemIndex?':
                        type('number.integer | null').describe('Parent item index.'),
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
                      'priceValidUntil?': type('string').describe(
                        'Price expiration date and time.',
                      ),
                      'quantity?': type('number.integer').describe(
                        'The quantity of the item the cart.',
                      ),
                      'requestIndex?': type('number.integer').describe(
                        'Request index information.',
                      ),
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
                      'itemIndex?': type('number.integer').describe(
                        'Index of item in items array.',
                      ),
                      'itemMetadata?': type({
                        'items?': type(
                          type({
                            'assemblyOptions?': type({
                              'composition?': type('string | null').describe(
                                'Composition information.',
                              ),
                              'id?': type('string').describe('Item ID.'),
                              'inputValues?': type({}).describe('Input values information.'),
                              'name?': type('string').describe('Item name.'),
                              'required?': type('boolean').describe(
                                'Indicates whether the item is required.',
                              ),
                            }).describe('Assembly options information.'),
                            'id?': type('string').describe('Item ID.'),
                            'seller?': type('string').describe('Seller.'),
                          }),
                        )
                          .array()
                          .describe(
                            'List of objects containing metadata on each item in the order.',
                          ),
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
                                  'lisPrice?': type('number.integer').describe(
                                    'Delivery window list price.',
                                  ),
                                  'price?':
                                    type('number.integer').describe('Delivery window price.'),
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
                                  'lisPrice?': type('number.integer').describe(
                                    'Delivery window list price.',
                                  ),
                                  'price?':
                                    type('number.integer').describe('Delivery window price.'),
                                  'startDateUtc?': type('string').describe(
                                    'Delivery window starting day and time in UTC.',
                                  ),
                                  'tax?': type('number.integer').describe('Delivery window tax.'),
                                }).describe(
                                  'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                ),
                                'id?': type('string').describe('SLA ID.'),
                                'listPrice?':
                                  type('number.integer').describe('List price in cents.'),
                                'lockTTL?': type('string').describe('Estimate date of delivery.'),
                                'name?': type('string').describe('SLA name.'),
                                'pickupDistance?':
                                  type('number.integer').describe('Pickup point distance.'),
                                'pickupPointId?':
                                  type('string | null').describe('Pickup point ID.'),
                                'pickupStoreInfo?': type({
                                  'additionalInfo?':
                                    type('string | null').describe('Additional information.'),
                                  'address?': type(type({}))
                                    .or('null')
                                    .describe('Address information.'),
                                  'dockId?':
                                    type('string | null').describe('Corresponding dock ID.'),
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
                            'lisPrice?': type('number.integer').describe(
                              'Delivery window list price.',
                            ),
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
                            'lisPrice?': type('number.integer').describe(
                              'Delivery window list price.',
                            ),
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
                          'pickupDistance?':
                            type('number.integer').describe('Pickup point distance.'),
                          'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                          'pickupStoreInfo?': type({
                            'additionalInfo?':
                              type('string | null').describe('Additional information.'),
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
                      'subscriptionData?': type(type({}))
                        .or('null')
                        .describe('Subscription information.'),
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
                      'paymentSystem?': type('number.integer').describe(
                        'Payment system identification.',
                      ),
                      'value?': type('number.integer').describe(
                        'Total value assigned to this payment.',
                      ),
                    }).describe('Installment options information.'),
                    'paymentSystems?': type(
                      type({
                        'availablePayments?': type('string | null').describe(
                          'Availability of payment.',
                        ),
                        'description?': type('string').describe('Description.'),
                        'displayDocument?': type('boolean').describe(
                          'Indicates whether a document is shown.',
                        ),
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
                        'validator?': type(type({}))
                          .or('null')
                          .describe('Payment system validator.'),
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
                }),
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
                type({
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
                      'allowEdition?': type('boolean').describe(
                        'Indicates whether edition is allowed.',
                      ),
                      'checkedInPickupPointId?':
                        type('string | null').describe('Checked in pickuppoint.'),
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
                      'isCheckedIn?': type('boolean').describe(
                        'Indicates whether order is checked in.',
                      ),
                      'isCompleted?': type('boolean').describe(
                        'Indicates whether order is completed.',
                      ),
                      'isUserDataVisible?': type('boolean').describe(
                        'Indicates whether user data is visible.',
                      ),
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
                          .describe(
                            'List of objects containing metadata on each item in the order.',
                          ),
                      }).describe('Item metadata.'),
                      'items?': type(
                        type({
                          'additionalInfo?': type({
                            'brandId?': type('string').describe('Brand ID.'),
                            'brandName?': type('string').describe('Brand name.'),
                            'dimension?': type('string | null').describe('Dimension.'),
                            'offeringInfo?':
                              type('string | null').describe('Offering information.'),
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
                          'manualPrice?':
                            type('number.integer | null').describe('Manual price in cents.'),
                          'manualPriceAppliedBy?': type('string | null').describe(
                            'User that applied the manual price, if that is the case.',
                          ),
                          'manufacturerCode?': type('string | null').describe('Manufacturer code.'),
                          'measurementUnit?': type('string').describe('Measurement unit'),
                          'modalType?': type('string | null').describe('Modal type.'),
                          'name?': type('string').describe('Product name.'),
                          'parentAssemblyBinding?': type('string | null').describe(
                            'Parent assembly binding.',
                          ),
                          'parentItemIndex?':
                            type('number.integer | null').describe('Parent item index.'),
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
                          'priceValidUntil?': type('string').describe(
                            'Price expiration date and time.',
                          ),
                          'productCategories?': type({
                            '{ID}?': type('string').describe(
                              'Product category corresponding to the ID in the field key.',
                            ),
                          }).describe(
                            'Object, where each field is an ID from `productCategoryIds`.',
                          ),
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
                      'orderFormCreationDate?': type('string').describe(
                        '`orderForm` creation date.',
                      ),
                      'orderGroup?': type('string').describe(
                        'Order group. Orders that involve different sellers are split into different orders of a same order group.',
                      ),
                      'orderId?': type('string').describe(
                        'ID of the order in the Order Management System (OMS).',
                      ),
                      'paymentData?': type({
                        'giftCards?': type(
                          type({
                            'balance?': type('number.integer').describe(
                              'Gift card balance in cents.',
                            ),
                            'id?': type('string').describe('Gift card ID.'),
                            'inUse?': type('boolean').describe(
                              'Indicates whether gift card is in use.',
                            ),
                            'isSpecialCard?': type('boolean').describe(
                              'Indicates whether gift card is special.',
                            ),
                            'name?': type('string').describe('Gift card name.'),
                            'redemptionCode?': type('string').describe(
                              'Gift card redemption code.',
                            ),
                            'value?': type('number.integer').describe('Gift card value in cents.'),
                          }),
                        )
                          .array()
                          .describe('Gift card information, if it applies to the order.'),
                        'transactions?': type(
                          type({
                            'isActive?': type('boolean').describe(
                              'Indicates whether transaction is active.',
                            ),
                            'merchantName?': type('string').describe('Merchant name.'),
                            'payments?': type(
                              type({
                                'accountId?': type('string').describe('Account ID.'),
                                'bin?': type('string').describe('Bin.'),
                                'installments?':
                                  type('number.integer').describe('Number of installments.'),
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
                        'teaser?': type('string[]').describe(
                          'List with rates and benefits teasers.',
                        ),
                      }).describe('Information on rates and benefits that apply to the order.'),
                      'roundingError?': type('number.integer').describe('Rounding error.'),
                      'salesAssociateId?': type('string').describe(
                        'Sales Associate (Seller) identification code.',
                      ),
                      'salesChannel?': type('string').describe('Sales channel.'),
                      'sellerOrderId?': type('string | null').describe(
                        'ID of the order in the seller.',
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
                          'isDisposable?': type('boolean').describe(
                            'Indicates whether address is disposable.',
                          ),
                          'neighborhood?': type('string').describe(
                            'Neighborhood of the shipping address.',
                          ),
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
                            'neighborhood?': type('string').describe(
                              'Neighborhood of the shipping address.',
                            ),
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
                          .describe(
                            'Array with information on the available addresses for the order.',
                          ),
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
                            'selectedSla?': type('string').describe(
                              'SLA selected by the customer.',
                            ),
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
                                'listPrice?':
                                  type('number.integer').describe('List price in cents.'),
                                'lockTTL?': type('string').describe('Estimate date of delivery.'),
                                'name?': type('string').describe('SLA name.'),
                                'pickupDistance?':
                                  type('number.integer').describe('Pickup point distance.'),
                                'pickupPointId?':
                                  type('string | null').describe('Pickup point ID.'),
                                'pickupStoreInfo?': type({
                                  'additionalInfo?':
                                    type('string | null').describe('Additional information.'),
                                  'address?': type(
                                    type({
                                      'addressType?': type('string').describe(
                                        'Type of address. For example, `Residential` or `Pickup`.',
                                      ),
                                      'city?': type('string').describe(
                                        'City of the shipping address.',
                                      ),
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
                                      'state?': type('string').describe(
                                        'State of the shipping address.',
                                      ),
                                      'street?': type('string').describe(
                                        'Street of the shipping address.',
                                      ),
                                    }),
                                  )
                                    .or('null')
                                    .describe('Address information.'),
                                  'dockId?':
                                    type('string | null').describe('Corresponding dock ID.'),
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
                            'neighborhood?': type('string').describe(
                              'Neighborhood of the shipping address.',
                            ),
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
                          .describe(
                            'Array with information on the selected addresses for the order.',
                          ),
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
                            'giftCardProvider?':
                              type('string | null').describe('Gift card provider.'),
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
                        'transactionId?': type('string').describe(
                          'ID of the transaction in the platform.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Information on each merchant transaction.'),
                    'receiverUri?': type('string').describe('Receiver URI.'),
                  }).describe('Information on each transaction pertinent to the order placed.'),
                }),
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
      type({
        'sc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('param', type({ countryCode: 'string', postalCode: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type({
                  'availableAccounts?': type('string[]').describe('Available accounts.'),
                  'availableAddresses?': type(
                    type({
                      'addressId?': type('string').describe('Address ID.'),
                      'addressType?': type('string').describe('Address type.'),
                      'city?': type('string').describe('City of the address.'),
                      'complement?': type('string | null').describe('Complement to the address.'),
                      'country?': type('string').describe(
                        'Country of the address. ISO three-letter code.',
                      ),
                      'geoCoordinates?': type('number[]').describe(
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                      ),
                      'isDisposable?': type('boolean').describe(
                        'Indicates whether address is disposable.',
                      ),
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
                  'isComplete?': type('boolean').describe(
                    'Indicates whether customer profile is complete.',
                  ),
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
                    'isCorporate?': type('boolean').describe(
                      'Indicates whether client is corporate.',
                    ),
                    'lastName?': type('string').describe('Last name.'),
                    'phone?': type('string').describe('Telephone number.'),
                    'profileCompleteOnLoading?': type('string | null').describe(
                      'Profile complete when loading.',
                    ),
                    'profileErrorOnLoading?': type('string | null').describe(
                      'Profile error when loading.',
                    ),
                    'stateInscription?': type('string | null').describe(
                      'State inscription. Used for corporate clients.',
                    ),
                    'tradeName?': type('string | null').describe(
                      'Trade name. Used for corporate clients.',
                    ),
                  }).describe('Customer profile information.'),
                  'userProfileId?': type('string').describe(
                    'Unique ID associated with the customer profile.',
                  ),
                }),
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
    validator('query', type({ email: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type({
                  'id?': type('string').describe('Region ID.'),
                  'sellers?': type(
                    type({
                      'id?': type('string').describe('Seller ID.'),
                      'logo?': type('string | null').describe('Seller logo.'),
                      'name?': type('string').describe('Seller name.'),
                    }),
                  )
                    .array()
                    .describe(
                      'Array with information on each seller retrieved for the given region.',
                    ),
                }),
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
    validator('param', type({ regionId: 'string' })),
    validator(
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', UpdateorderFormconfigurationRequestSchema),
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', WaitingTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
