import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.partial(
                        v.object({
                          code: v.pipe(v.string(), v.description('Error code.')),
                          exception: v.pipe(
                            v.nullable(v.string()),
                            v.description('Error exception.'),
                          ),
                          message: v.pipe(v.string(), v.description('Error message.')),
                        }),
                      ),
                      v.description('Information on the error.'),
                    ),
                    operationId: v.pipe(v.string(), v.description('Operation ID.')),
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
    validator('param', v.object({ orderGroup: v.optional(v.string(), '123456789') })),
    validator(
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
    validator(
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
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    validator(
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
    validator(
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
    validator('param', v.object({ orderFormId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
    validator('param', v.object({ orderFormId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
    validator('param', v.object({ orderFormId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    salesAssociateId: v.pipe(
                      v.string(),
                      v.description('Sales Associate (Seller) identification code.'),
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
    validator('param', v.object({ orderFormId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
    validator('param', v.object({ orderFormId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
    validator('param', v.object({ orderFormId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
                v.object({
                  allowManualPrice: v.optional(
                    v.pipe(v.boolean(), v.description('Permission to modify item price manually.')),
                  ),
                  availableAccounts: v.optional(
                    v.pipe(v.array(v.string()), v.description('Available accounts.')),
                  ),
                  availableAddresses: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            addressId: v.pipe(v.string(), v.description('Address ID.')),
                            addressType: v.pipe(v.string(), v.description('Address type.')),
                            city: v.pipe(v.string(), v.description('City of the address.')),
                            complement: v.pipe(
                              v.nullable(v.string()),
                              v.description('Complement to the address.'),
                            ),
                            country: v.pipe(
                              v.string(),
                              v.description('Country of the address. ISO three-letter code.'),
                            ),
                            geoCoordinates: v.pipe(
                              v.array(v.number()),
                              v.description(
                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                              ),
                            ),
                            isDisposable: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether address is disposable.'),
                            ),
                            neighborhood: v.pipe(
                              v.string(),
                              v.description('Neighborhood of the address.'),
                            ),
                            number: v.pipe(v.string(), v.description('Number of the address.')),
                            receiverName: v.pipe(
                              v.string(),
                              v.description('Name of the receiver.'),
                            ),
                            reference: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Reference that may help in the location of the address.',
                              ),
                            ),
                            state: v.pipe(v.string(), v.description('State of the address.')),
                            street: v.pipe(v.string(), v.description('Street of the address.')),
                          }),
                        ),
                      ),
                      v.description('Information on each available address.'),
                    ),
                  ),
                  canEditData: v.optional(
                    v.pipe(v.boolean(), v.description('Data can be edited.')),
                  ),
                  clientPreferencesData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          locale: v.pipe(
                            v.string(),
                            v.description("Client's locale. Examples: `pt-BR` and `en-US`."),
                          ),
                          optinNewsLetter: v.pipe(
                            v.boolean(),
                            v.description(
                              '`true` if the client opted to receive newsletter from the store.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Object containing preferences from the client who placed the order.',
                      ),
                    ),
                  ),
                  clientProfileData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          corporateDocument: v.pipe(
                            v.nullable(v.string()),
                            v.description('Corporate document, if the customer is a legal entity.'),
                          ),
                          corporateName: v.pipe(
                            v.nullable(v.string()),
                            v.description('Company name, if the customer is a legal entity.'),
                          ),
                          corporatePhone: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'Corporate phone number, if the customer is a legal entity.',
                            ),
                          ),
                          customerClass: v.pipe(
                            v.nullable(v.string()),
                            v.description('Customer class.'),
                          ),
                          document: v.pipe(
                            v.string(),
                            v.description('Document informed by the customer.'),
                          ),
                          documentType: v.pipe(
                            v.string(),
                            v.description('Type of the document informed by the customer.'),
                          ),
                          email: v.pipe(v.string(), v.description('Email address.')),
                          firstName: v.pipe(v.string(), v.description('First name.')),
                          isCorporate: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the customer is a legal entity.'),
                          ),
                          lastName: v.pipe(v.string(), v.description('Last name.')),
                          phone: v.pipe(v.string(), v.description('Phone number.')),
                          profileCompleteOnLoading: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether profile is complete on loading.'),
                          ),
                          profileErrorOnLoading: v.pipe(
                            v.nullable(v.boolean()),
                            v.description('Indicates whether profile presents error on loading.'),
                          ),
                          stateInscription: v.pipe(
                            v.nullable(v.string()),
                            v.description('State inscription, if the customer is a legal entity.'),
                          ),
                          tradeName: v.pipe(
                            v.nullable(v.string()),
                            v.description('Trade name, if the customer is a legal entity.'),
                          ),
                        }),
                      ),
                      v.description("Customer's profile information."),
                    ),
                  ),
                  commercialConditionData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Object containing commercial condition information.'),
                    ),
                  ),
                  customData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Customer additional information.'),
                    ),
                  ),
                  giftRegistryData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Gift registry list information.'),
                    ),
                  ),
                  hooksData: v.optional(
                    v.pipe(v.nullable(v.object({})), v.description('Hooks information.')),
                  ),
                  ignoreProfileData: v.optional(
                    v.pipe(v.boolean(), v.description('Ignore customer profile data.')),
                  ),
                  invoiceData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        "Object containing information pertinent to the order's invoice.",
                      ),
                    ),
                  ),
                  isCheckedIn: v.optional(
                    v.pipe(v.boolean(), v.description('Indicates whether order is checked in.')),
                  ),
                  itemMetadata: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          items: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                                  ean: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('European Article Number.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('Item ID.')),
                                  imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                                  name: v.pipe(v.string(), v.description('Product name.')),
                                  productId: v.pipe(v.string(), v.description('Product ID.')),
                                  refId: v.pipe(v.string(), v.description('Ref ID.')),
                                  seller: v.pipe(v.string(), v.description('Seller.')),
                                  skuName: v.pipe(v.string(), v.description('SKU name.')),
                                }),
                              ),
                            ),
                            v.description(
                              'List of objects containing metadata on each item in the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Item metadata.'),
                    ),
                  ),
                  items: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            additionalInfo: v.pipe(
                              v.partial(
                                v.object({
                                  brandId: v.pipe(v.string(), v.description('Brand ID.')),
                                  brandName: v.pipe(v.string(), v.description('Brand name.')),
                                  dimension: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Dimension.'),
                                  ),
                                  offeringInfo: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering information.'),
                                  ),
                                  offeringType: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering type.'),
                                  ),
                                  offeringTypeId: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering type ID.'),
                                  ),
                                }),
                              ),
                              v.description('Additional information.'),
                            ),
                            attachments: v.pipe(
                              v.array(v.string()),
                              v.description('Array containing information on attachments.'),
                            ),
                            availability: v.pipe(v.string(), v.description('Availability')),
                            bundleItems: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Service identifier.'),
                                    ),
                                    name: v.pipe(v.string(), v.description('Service name.')),
                                    price: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Service price in cents.'),
                                    ),
                                    type: v.pipe(v.string(), v.description('Service type.')),
                                  }),
                                ),
                              ),
                              v.description(
                                'Information on services sold along with the SKU. Example: a gift package.',
                              ),
                            ),
                            detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                            ean: v.pipe(
                              v.nullable(v.string()),
                              v.description('European Article Number.'),
                            ),
                            id: v.pipe(v.string(), v.description('ID of the item.')),
                            imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                            isGift: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether item is a gift.'),
                            ),
                            listPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('List price in cents.'),
                            ),
                            manualPrice: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('Manual price in cents.'),
                            ),
                            manualPriceAppliedBy: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'User that applied the manual price, if that is the case.',
                              ),
                            ),
                            manufacturerCode: v.pipe(
                              v.nullable(v.string()),
                              v.description('Manufacturer code.'),
                            ),
                            measurementUnit: v.pipe(v.string(), v.description('Measurement unit')),
                            modalType: v.pipe(v.nullable(v.string()), v.description('Modal type.')),
                            name: v.pipe(v.string(), v.description('Product name.')),
                            parentAssemblyBinding: v.pipe(
                              v.nullable(v.string()),
                              v.description('Parent assembly binding.'),
                            ),
                            parentItemIndex: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('Parent item index.'),
                            ),
                            preSaleDate: v.pipe(
                              v.nullable(v.string()),
                              v.description('Presale date.'),
                            ),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Price in cents.'),
                            ),
                            priceDefinition: v.pipe(
                              v.partial(
                                v.object({
                                  calculatedSellingPrice: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      "Item's calculated unitary selling price in cents.",
                                    ),
                                  ),
                                  sellingPrices: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          quantity: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Rounding quantity, meaning how many items are rounded to this value.',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Value in cents for that specific rounding.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                                    ),
                                  ),
                                  total: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Total value for all units of the item in cents.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Price information for all units of a specific item.'),
                            ),
                            priceTags: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    identifier: v.pipe(
                                      v.string(),
                                      v.description('Price tag identifier.'),
                                    ),
                                    isPercentual: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Indicates whether price tag value is applied through a percentage.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Price tag name.')),
                                    rawValue: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag raw value.'),
                                    ),
                                    value: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag value.'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              ),
                            ),
                            priceValidUntil: v.pipe(
                              v.string(),
                              v.description('Price expiration date and time.'),
                            ),
                            productCategories: v.pipe(
                              v.partial(
                                v.object({
                                  '{ID}': v.pipe(
                                    v.string(),
                                    v.description(
                                      'Product category corresponding to the ID in the field key.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Object, where each field is an ID from `productCategoryIds`.',
                              ),
                            ),
                            productCategoryIds: v.pipe(
                              v.string(),
                              v.description('Product category IDs.'),
                            ),
                            productId: v.pipe(v.string(), v.description('Product ID.')),
                            productRefId: v.pipe(v.string(), v.description('Product Ref ID.')),
                            quantity: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Quantity.'),
                            ),
                            refId: v.pipe(v.string(), v.description('Ref ID.')),
                            rewardValue: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Reward value in cents.'),
                            ),
                            seller: v.pipe(v.string(), v.description('Seller.')),
                            sellerChain: v.pipe(
                              v.array(v.pipe(v.string(), v.description('Seller.'))),
                              v.description(
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                              ),
                            ),
                            sellingPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                              ),
                            ),
                            skuName: v.pipe(v.string(), v.description('SKU name.')),
                            tax: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Tax value in cents.'),
                            ),
                            uniqueId: v.pipe(v.string(), v.description('Unique ID.')),
                            unitMultiplier: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Unit multiplier'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Information on each item in the order.'),
                    ),
                  ),
                  itemsOrdination: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          ascending: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the ordering is ascending.'),
                          ),
                          criteria: v.pipe(
                            v.string(),
                            v.description('Criteria adopted to order the items in the list.'),
                          ),
                        }),
                      ),
                      v.description(
                        'Object containing information about the ordering of items within the orderForm.',
                      ),
                    ),
                  ),
                  loggedIn: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Indicates whether the user is logged into the store.'),
                    ),
                  ),
                  marketingData: v.optional(
                    v.pipe(
                      v.object({
                        coupon: v.pipe(
                          v.optional(v.string(), 'free-shipping'),
                          v.description(
                            'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
                          ),
                        ),
                        utmCampaign: v.pipe(
                          v.optional(v.nullable(v.string()), 'Black friday'),
                          v.description('UTM campaign.'),
                        ),
                        utmMedium: v.pipe(
                          v.optional(v.nullable(v.string()), 'CPC'),
                          v.description('UTM medium.'),
                        ),
                        utmSource: v.pipe(
                          v.optional(v.nullable(v.string()), 'Facebook'),
                          v.description('UTM source.'),
                        ),
                        utmiCampaign: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_campaign-exmaple'),
                          v.description('utmi_campaign (internal utm).'),
                        ),
                        utmiPage: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_page-example'),
                          v.description('utmi_page (internal utm).'),
                        ),
                        utmiPart: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_part-exmaple'),
                          v.description('utmi_part (internal utm).'),
                        ),
                      }),
                      v.description(
                        'Object containIng promotion data such as coupon tracking information and internal or external UTMs.',
                      ),
                    ),
                  ),
                  messages: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Array containing an object for each message generated by our servers while processing the request.',
                      ),
                    ),
                  ),
                  openTextField: v.pipe(
                    v.optional(v.nullable(v.string()), 'open-text-example'),
                    v.description(
                      'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
                    ),
                  ),
                  orderFormId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the orderForm corresponding to a specific cart.'),
                    ),
                  ),
                  paymentData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          giftCards: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  balance: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Gift card balance in cents.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('Gift card ID.')),
                                  inUse: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether gift card is in use.'),
                                  ),
                                  isSpecialCard: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether gift card is special.'),
                                  ),
                                  name: v.pipe(v.string(), v.description('Gift card name.')),
                                  redemptionCode: v.pipe(
                                    v.string(),
                                    v.description('Gift card redemption code.'),
                                  ),
                                  value: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Gift card value in cents.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Gift card information, if it applies to the order.'),
                          ),
                          transactions: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  isActive: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether transaction is active.'),
                                  ),
                                  merchantName: v.pipe(v.string(), v.description('Merchant name.')),
                                  payments: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          accountId: v.pipe(
                                            v.string(),
                                            v.description('Account ID.'),
                                          ),
                                          bin: v.pipe(v.string(), v.description('Bin.')),
                                          installments: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Number of installments.'),
                                          ),
                                          paymentSystem: v.pipe(
                                            v.string(),
                                            v.description('Payment system.'),
                                          ),
                                          referenceValue: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Value including interest, in case it applies. Displayed in cents.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on each payment.'),
                                  ),
                                  sharedTransaction: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whather transaction is shared.'),
                                  ),
                                  transactionId: v.pipe(
                                    v.string(),
                                    v.description('Transaction ID.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Information on each transaction pertinent to the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description("Information on the order's payment."),
                    ),
                  ),
                  profileProvider: v.optional(
                    v.pipe(v.string(), v.description('Profile provider.')),
                  ),
                  ratesAndBenefitsData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          rateAndBenefitsIdentifiers: v.pipe(
                            v.array(v.string()),
                            v.description('List with rates and benefits identifiers.'),
                          ),
                          teaser: v.pipe(
                            v.array(v.string()),
                            v.description('List with rates and benefits teasers.'),
                          ),
                        }),
                      ),
                      v.description('Information on rates and benefits that apply to the order.'),
                    ),
                  ),
                  salesChannel: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Attribute created by the seller, in their VTEX store configuration.',
                      ),
                    ),
                  ),
                  selectableGifts: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description('Array containing the data of the item selected as a gift.'),
                    ),
                  ),
                  sellers: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('Seller ID.')),
                            logo: v.pipe(v.nullable(v.string()), v.description('Seller logo.')),
                            name: v.pipe(v.string(), v.description('Seller name.')),
                          }),
                        ),
                      ),
                      v.description('Information on each seller.'),
                    ),
                  ),
                  shippingData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          address: v.pipe(
                            v.partial(
                              v.object({
                                addressId: v.pipe(v.string(), v.description('Address ID.')),
                                addressType: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Type of address. For example, `Residential` or `Pickup`.',
                                  ),
                                ),
                                city: v.pipe(
                                  v.string(),
                                  v.description('City of the shipping address.'),
                                ),
                                complement: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Complement to the shipping address, in case it applies.',
                                  ),
                                ),
                                country: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Three letter ISO code of the country of the shipping address.',
                                  ),
                                ),
                                geoCoordinates: v.pipe(
                                  v.array(v.number()),
                                  v.description(
                                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  ),
                                ),
                                isDisposable: v.pipe(
                                  v.boolean(),
                                  v.description('Indicates whether address is disposable.'),
                                ),
                                neighborhood: v.pipe(
                                  v.string(),
                                  v.description('Neighborhood of the shipping address.'),
                                ),
                                number: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Number of the building, house or apartment in the shipping address.',
                                  ),
                                ),
                                postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                receiverName: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Name of the person who is going to receive the order.',
                                  ),
                                ),
                                reference: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  ),
                                ),
                                state: v.pipe(
                                  v.string(),
                                  v.description('State of the shipping address.'),
                                ),
                                street: v.pipe(
                                  v.string(),
                                  v.description('Street of the shipping address.'),
                                ),
                              }),
                            ),
                            v.description('Address information.'),
                          ),
                          availableAddresses: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  addressType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                    ),
                                  ),
                                  city: v.pipe(
                                    v.string(),
                                    v.description('City of the shipping address.'),
                                  ),
                                  complement: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Complement to the shipping address, in case it applies.',
                                    ),
                                  ),
                                  country: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Three letter ISO code of the country of the shipping address.',
                                    ),
                                  ),
                                  geoCoordinates: v.pipe(
                                    v.array(v.number()),
                                    v.description(
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                    ),
                                  ),
                                  isDisposable: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether address is disposable.'),
                                  ),
                                  neighborhood: v.pipe(
                                    v.string(),
                                    v.description('Neighborhood of the shipping address.'),
                                  ),
                                  number: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Number of the building, house or apartment in the shipping address.',
                                    ),
                                  ),
                                  postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                  receiverName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Name of the person who is going to receive the order.',
                                    ),
                                  ),
                                  reference: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    ),
                                  ),
                                  state: v.pipe(
                                    v.string(),
                                    v.description('State of the shipping address.'),
                                  ),
                                  street: v.pipe(
                                    v.string(),
                                    v.description('Street of the shipping address.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with information on the available addresses for the order.',
                            ),
                          ),
                          logisticsInfo: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  deliveryChannels: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          id: v.pipe(
                                            v.string(),
                                            v.description('Delivery channel ID.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('List of available delivery channels.'),
                                  ),
                                  itemId: v.pipe(v.string(), v.description('Item ID.')),
                                  itemIndex: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Index corresponding to the position of the object in the `items` array.',
                                    ),
                                  ),
                                  selectedDeliveryChannel: v.pipe(
                                    v.string(),
                                    v.description('Delivery channel selected by the customer.'),
                                  ),
                                  selectedSla: v.pipe(
                                    v.string(),
                                    v.description('SLA selected by the customer.'),
                                  ),
                                  shipsTo: v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.string(),
                                        v.description('Three letter country code.'),
                                      ),
                                    ),
                                    v.description(
                                      'List of countries that the item may be shipped to.',
                                    ),
                                  ),
                                  slas: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          deliveryChannel: v.pipe(
                                            v.string(),
                                            v.description('Delivery channel.'),
                                          ),
                                          deliveryIds: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  courierId: v.pipe(
                                                    v.string(),
                                                    v.description('Courier ID.'),
                                                  ),
                                                  courierName: v.pipe(
                                                    v.string(),
                                                    v.description('Courier name.'),
                                                  ),
                                                  dockId: v.pipe(
                                                    v.string(),
                                                    v.description('Warehouse ID.'),
                                                  ),
                                                  quantity: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Quantity.'),
                                                  ),
                                                  warehouseId: v.pipe(
                                                    v.string(),
                                                    v.description('Warehouse ID.'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description('Information on each delivery ID.'),
                                          ),
                                          id: v.pipe(v.string(), v.description('SLA ID.')),
                                          listPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('List price in cents.'),
                                          ),
                                          lockTTL: v.pipe(
                                            v.string(),
                                            v.description('Estimate date of delivery.'),
                                          ),
                                          name: v.pipe(v.string(), v.description('SLA name.')),
                                          pickupDistance: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Pickup point distance.'),
                                          ),
                                          pickupPointId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Pickup point ID.'),
                                          ),
                                          pickupStoreInfo: v.pipe(
                                            v.partial(
                                              v.object({
                                                additionalInfo: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Additional information.'),
                                                ),
                                                address: v.pipe(
                                                  v.nullable(
                                                    v.partial(
                                                      v.object({
                                                        addressType: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Type of address. For example, `Residential` or `Pickup`.',
                                                          ),
                                                        ),
                                                        city: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'City of the shipping address.',
                                                          ),
                                                        ),
                                                        complement: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'Complement to the shipping address, in case it applies.',
                                                          ),
                                                        ),
                                                        country: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Three letter ISO code of the country of the shipping address.',
                                                          ),
                                                        ),
                                                        geoCoordinates: v.pipe(
                                                          v.array(v.number()),
                                                          v.description(
                                                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                                          ),
                                                        ),
                                                        neighborhood: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Neighborhood of the shipping address.',
                                                          ),
                                                        ),
                                                        number: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Number of the building, house or apartment in the shipping address.',
                                                          ),
                                                        ),
                                                        postalCode: v.pipe(
                                                          v.string(),
                                                          v.description('Postal code.'),
                                                        ),
                                                        reference: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                          ),
                                                        ),
                                                        state: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'State of the shipping address.',
                                                          ),
                                                        ),
                                                        street: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Street of the shipping address.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                  ),
                                                  v.description('Address information.'),
                                                ),
                                                dockId: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Corresponding dock ID.'),
                                                ),
                                                friendlyName: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Friendly name.'),
                                                ),
                                                isPickupStore: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Indicates whether it is the pickup store.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Information on the pickup store.'),
                                          ),
                                          polygonName: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Polygon name.'),
                                          ),
                                          price: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Price in cents.'),
                                          ),
                                          shippingEstimate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                                            ),
                                          ),
                                          shippingEstimateDate: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Shipping estimate date.'),
                                          ),
                                          tax: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Tax in cents.'),
                                          ),
                                          transitTime: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Transit time. For instance, "three business days" is represented `3bd`.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on available SLAs.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
                            ),
                          ),
                          selectedAddresses: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  addressType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                    ),
                                  ),
                                  city: v.pipe(
                                    v.string(),
                                    v.description('City of the shipping address.'),
                                  ),
                                  complement: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Complement to the shipping address, in case it applies.',
                                    ),
                                  ),
                                  country: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Three letter ISO code of the country of the shipping address.',
                                    ),
                                  ),
                                  geoCoordinates: v.pipe(
                                    v.array(v.number()),
                                    v.description(
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                    ),
                                  ),
                                  isDisposable: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether address is disposable.'),
                                  ),
                                  neighborhood: v.pipe(
                                    v.string(),
                                    v.description('Neighborhood of the shipping address.'),
                                  ),
                                  number: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Number of the building, house or apartment in the shipping address.',
                                    ),
                                  ),
                                  postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                  receiverName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Name of the person who is going to receive the order.',
                                    ),
                                  ),
                                  reference: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    ),
                                  ),
                                  state: v.pipe(
                                    v.string(),
                                    v.description('State of the shipping address.'),
                                  ),
                                  street: v.pipe(
                                    v.string(),
                                    v.description('Street of the shipping address.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with information on the selected addresses for the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Shipping information pertinent to the order.'),
                    ),
                  ),
                  storeId: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('ID of the store.')),
                  ),
                  storePreferencesData: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        "Object containing data from the store's configuration (stored in VTEX's License Manager).",
                      ),
                    ),
                  ),
                  subscriptionData: v.optional(
                    v.pipe(v.nullable(v.object({})), v.description('Subscription information.')),
                  ),
                  totalizers: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                      ),
                    ),
                  ),
                  userProfileId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Unique ID associated with the customer profile.'),
                    ),
                  ),
                  userType: v.optional(v.pipe(v.nullable(v.string()), v.description('User type.'))),
                  value: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                      ),
                    ),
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
    validator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
    validator('param', v.object({ orderFormId: v.string(), appId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.pipe(v.any(), v.description('Here you must add the pairs of Field Name and Field Value.')),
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
      v.object({ orderFormId: v.string(), appId: v.string(), appFieldName: v.string() }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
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
    validator(
      'param',
      v.object({ orderFormId: v.string(), appId: v.string(), appFieldName: v.string() }),
    ),
    validator(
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
    validator('param', v.object({ orderFormId: v.string() })),
    validator(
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
    validator(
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
                v.object({
                  allowManualPrice: v.optional(
                    v.pipe(v.boolean(), v.description('Permission to modify item price manually.')),
                  ),
                  availableAccounts: v.optional(
                    v.pipe(v.array(v.string()), v.description('Available accounts.')),
                  ),
                  availableAddresses: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            addressId: v.pipe(v.string(), v.description('Address ID.')),
                            addressType: v.pipe(v.string(), v.description('Address type.')),
                            city: v.pipe(v.string(), v.description('City of the address.')),
                            complement: v.pipe(
                              v.nullable(v.string()),
                              v.description('Complement to the address.'),
                            ),
                            country: v.pipe(
                              v.string(),
                              v.description('Country of the address. ISO three-letter code.'),
                            ),
                            geoCoordinates: v.pipe(
                              v.array(v.number()),
                              v.description(
                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                              ),
                            ),
                            isDisposable: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether address is disposable.'),
                            ),
                            neighborhood: v.pipe(
                              v.string(),
                              v.description('Neighborhood of the address.'),
                            ),
                            number: v.pipe(v.string(), v.description('Number of the address.')),
                            receiverName: v.pipe(
                              v.string(),
                              v.description('Name of the receiver.'),
                            ),
                            reference: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Reference that may help in the location of the address.',
                              ),
                            ),
                            state: v.pipe(v.string(), v.description('State of the address.')),
                            street: v.pipe(v.string(), v.description('Street of the address.')),
                          }),
                        ),
                      ),
                      v.description('Information on each available address.'),
                    ),
                  ),
                  canEditData: v.optional(
                    v.pipe(v.boolean(), v.description('Data can be edited.')),
                  ),
                  clientPreferencesData: v.optional(
                    v.pipe(
                      v.object({
                        locale: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("Client's locale. Examples: `pt-BR` and `en-US`."),
                          ),
                        ),
                        optinNewsLetter: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            '`true` if the client opted to receive newsletter from the store.',
                          ),
                        ),
                      }),
                      v.description(
                        'Object containing preferences from the client who placed the order.',
                      ),
                    ),
                  ),
                  clientProfileData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          corporateDocument: v.pipe(
                            v.nullable(v.string()),
                            v.description('Corporate document, if the customer is a legal entity.'),
                          ),
                          corporateName: v.pipe(
                            v.nullable(v.string()),
                            v.description('Company name, if the customer is a legal entity.'),
                          ),
                          corporatePhone: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'Corporate phone number, if the customer is a legal entity.',
                            ),
                          ),
                          customerClass: v.pipe(
                            v.nullable(v.string()),
                            v.description('Customer class.'),
                          ),
                          document: v.pipe(
                            v.string(),
                            v.description('Document informed by the customer.'),
                          ),
                          documentType: v.pipe(
                            v.string(),
                            v.description('Type of the document informed by the customer.'),
                          ),
                          email: v.pipe(v.string(), v.description('Email address.')),
                          firstName: v.pipe(v.string(), v.description('First name.')),
                          isCorporate: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the customer is a legal entity.'),
                          ),
                          lastName: v.pipe(v.string(), v.description('Last name.')),
                          phone: v.pipe(v.string(), v.description('Phone number.')),
                          profileCompleteOnLoading: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether profile is complete on loading.'),
                          ),
                          profileErrorOnLoading: v.pipe(
                            v.nullable(v.boolean()),
                            v.description('Indicates whether profile presents error on loading.'),
                          ),
                          stateInscription: v.pipe(
                            v.nullable(v.string()),
                            v.description('State inscription, if the customer is a legal entity.'),
                          ),
                          tradeName: v.pipe(
                            v.nullable(v.string()),
                            v.description('Trade name, if the customer is a legal entity.'),
                          ),
                        }),
                      ),
                      v.description("Customer's profile information."),
                    ),
                  ),
                  commercialConditionData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Object containing commercial condition information.'),
                    ),
                  ),
                  customData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Customer additional information.'),
                    ),
                  ),
                  giftRegistryData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Gift registry list information.'),
                    ),
                  ),
                  hooksData: v.optional(
                    v.pipe(v.nullable(v.object({})), v.description('Hooks information.')),
                  ),
                  ignoreProfileData: v.optional(
                    v.pipe(v.boolean(), v.description('Ignore customer profile data.')),
                  ),
                  invoiceData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        "Object containing information pertinent to the order's invoice.",
                      ),
                    ),
                  ),
                  isCheckedIn: v.optional(
                    v.pipe(v.boolean(), v.description('Indicates whether order is checked in.')),
                  ),
                  itemMetadata: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          items: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                                  ean: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('European Article Number.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('Item ID.')),
                                  imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                                  name: v.pipe(v.string(), v.description('Product name.')),
                                  productId: v.pipe(v.string(), v.description('Product ID.')),
                                  refId: v.pipe(v.string(), v.description('Ref ID.')),
                                  seller: v.pipe(v.string(), v.description('Seller.')),
                                  skuName: v.pipe(v.string(), v.description('SKU name.')),
                                }),
                              ),
                            ),
                            v.description(
                              'List of objects containing metadata on each item in the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Item metadata.'),
                    ),
                  ),
                  items: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            additionalInfo: v.pipe(
                              v.partial(
                                v.object({
                                  brandId: v.pipe(v.string(), v.description('Brand ID.')),
                                  brandName: v.pipe(v.string(), v.description('Brand name.')),
                                  dimension: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Dimension.'),
                                  ),
                                  offeringInfo: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering information.'),
                                  ),
                                  offeringType: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering type.'),
                                  ),
                                  offeringTypeId: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering type ID.'),
                                  ),
                                }),
                              ),
                              v.description('Additional information.'),
                            ),
                            attachments: v.pipe(
                              v.array(v.string()),
                              v.description('Array containing information on attachments.'),
                            ),
                            availability: v.pipe(v.string(), v.description('Availability.')),
                            bundleItems: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Service identifier.'),
                                    ),
                                    name: v.pipe(v.string(), v.description('Service name.')),
                                    price: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Service price in cents.'),
                                    ),
                                    type: v.pipe(v.string(), v.description('Service type.')),
                                  }),
                                ),
                              ),
                              v.description(
                                'Information on services sold along with the SKU. Example: a gift package.',
                              ),
                            ),
                            detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                            ean: v.pipe(
                              v.nullable(v.string()),
                              v.description('European Article Number.'),
                            ),
                            id: v.pipe(v.string(), v.description('ID of the item.')),
                            imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                            isGift: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether item is a gift.'),
                            ),
                            listPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('List price in cents.'),
                            ),
                            manualPrice: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('Manual price in cents.'),
                            ),
                            manualPriceAppliedBy: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'User that applied the manual price, if that is the case.',
                              ),
                            ),
                            manufacturerCode: v.pipe(
                              v.nullable(v.string()),
                              v.description('Manufacturer code.'),
                            ),
                            measurementUnit: v.pipe(v.string(), v.description('Measurement unit.')),
                            modalType: v.pipe(v.nullable(v.string()), v.description('Modal type.')),
                            name: v.pipe(v.string(), v.description('Product name.')),
                            parentAssemblyBinding: v.pipe(
                              v.nullable(v.string()),
                              v.description('Parent assembly binding.'),
                            ),
                            parentItemIndex: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('Parent item index.'),
                            ),
                            preSaleDate: v.pipe(
                              v.nullable(v.string()),
                              v.description('Presale date.'),
                            ),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Price in cents.'),
                            ),
                            priceDefinition: v.pipe(
                              v.partial(
                                v.object({
                                  calculatedSellingPrice: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      "Item's calculated unitary selling price in cents.",
                                    ),
                                  ),
                                  sellingPrices: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          quantity: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Rounding quantity, meaning how many items are rounded to this value.',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Value in cents for that specific rounding.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                                    ),
                                  ),
                                  total: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Total value for all units of the item in cents.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Price information for all units of a specific item.'),
                            ),
                            priceTags: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    identifier: v.pipe(
                                      v.string(),
                                      v.description('Price tag identifier.'),
                                    ),
                                    isPercentual: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Indicates whether price tag value is applied through a percentage.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Price tag name.')),
                                    rawValue: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag raw value.'),
                                    ),
                                    value: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag value.'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              ),
                            ),
                            priceValidUntil: v.pipe(
                              v.string(),
                              v.description('Price expiration date and time.'),
                            ),
                            productCategories: v.pipe(
                              v.partial(
                                v.object({
                                  '{ID}': v.pipe(
                                    v.string(),
                                    v.description(
                                      'Product category corresponding to the ID in the field key.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Object, where each field is an ID from `productCategoryIds`.',
                              ),
                            ),
                            productCategoryIds: v.pipe(
                              v.string(),
                              v.description('Product category IDs.'),
                            ),
                            productId: v.pipe(v.string(), v.description('Product ID.')),
                            productRefId: v.pipe(v.string(), v.description('Product Ref ID.')),
                            quantity: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Quantity.'),
                            ),
                            refId: v.pipe(v.string(), v.description('Ref ID.')),
                            rewardValue: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Reward value in cents.'),
                            ),
                            seller: v.pipe(v.string(), v.description('Seller.')),
                            sellerChain: v.pipe(
                              v.array(v.pipe(v.string(), v.description('Seller.'))),
                              v.description(
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                              ),
                            ),
                            sellingPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                              ),
                            ),
                            skuName: v.pipe(v.string(), v.description('SKU name.')),
                            tax: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Tax value in cents.'),
                            ),
                            uniqueId: v.pipe(v.string(), v.description('Unique ID.')),
                            unitMultiplier: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Unit multiplier.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Information on each item in the order.'),
                    ),
                  ),
                  itemsOrdination: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          ascending: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the ordering is ascending.'),
                          ),
                          criteria: v.pipe(
                            v.string(),
                            v.description('Criteria adopted to order the items in the list.'),
                          ),
                        }),
                      ),
                      v.description(
                        'Object containing information about the ordering of items within the orderForm.',
                      ),
                    ),
                  ),
                  loggedIn: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Indicates whether the user is logged into the store.'),
                    ),
                  ),
                  marketingData: v.optional(
                    v.pipe(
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
                        utmMedium: v.pipe(
                          v.optional(v.string(), 'CPC'),
                          v.description('UTM medium.'),
                        ),
                        utmSource: v.pipe(
                          v.optional(v.string(), 'Facebook'),
                          v.description('UTM source.'),
                        ),
                        utmiCampaign: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_campaign-example'),
                          v.description('utmi_campaign (internal utm).'),
                        ),
                        utmiPage: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_page-example'),
                          v.description('utmi_page (internal utm).'),
                        ),
                        utmiPart: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_part-example'),
                          v.description('utmi_part (internal utm).'),
                        ),
                      }),
                      v.description(
                        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                      ),
                    ),
                  ),
                  messages: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Array containing an object for each message generated by our servers while processing the request.',
                      ),
                    ),
                  ),
                  openTextField: v.pipe(
                    v.optional(v.nullable(v.string()), 'open-text-example'),
                    v.description(
                      'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
                    ),
                  ),
                  orderFormId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the orderForm corresponding to a specific cart.'),
                    ),
                  ),
                  paymentData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          giftCards: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  balance: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Gift card balance in cents.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('Gift card ID.')),
                                  inUse: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether gift card is in use.'),
                                  ),
                                  isSpecialCard: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether gift card is special.'),
                                  ),
                                  name: v.pipe(v.string(), v.description('Gift card name.')),
                                  redemptionCode: v.pipe(
                                    v.string(),
                                    v.description('Gift card redemption code.'),
                                  ),
                                  value: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Gift card value in cents.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Gift card information, if it applies to the order.'),
                          ),
                          transactions: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  isActive: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether transaction is active.'),
                                  ),
                                  merchantName: v.pipe(v.string(), v.description('Merchant name.')),
                                  payments: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          accountId: v.pipe(
                                            v.string(),
                                            v.description('Account ID.'),
                                          ),
                                          bin: v.pipe(v.string(), v.description('Bin.')),
                                          installments: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Number of installments.'),
                                          ),
                                          paymentSystem: v.pipe(
                                            v.string(),
                                            v.description('Payment system.'),
                                          ),
                                          referenceValue: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Value including interest, in case it applies. Displayed in cents.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on each payment.'),
                                  ),
                                  sharedTransaction: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whather transaction is shared.'),
                                  ),
                                  transactionId: v.pipe(
                                    v.string(),
                                    v.description('Transaction ID.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Information on each transaction pertinent to the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description("Information on the order's payment."),
                    ),
                  ),
                  profileProvider: v.optional(
                    v.pipe(v.string(), v.description('Profile provider.')),
                  ),
                  ratesAndBenefitsData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          rateAndBenefitsIdentifiers: v.pipe(
                            v.array(v.string()),
                            v.description('List with rates and benefits identifiers.'),
                          ),
                          teaser: v.pipe(
                            v.array(v.string()),
                            v.description('List with rates and benefits teasers.'),
                          ),
                        }),
                      ),
                      v.description('Information on rates and benefits that apply to the order.'),
                    ),
                  ),
                  salesChannel: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Attribute created by the seller, in their VTEX store configuration.',
                      ),
                    ),
                  ),
                  selectableGifts: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description('Array containing the data of the item selected as a gift.'),
                    ),
                  ),
                  sellers: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('Seller ID.')),
                            logo: v.pipe(v.nullable(v.string()), v.description('Seller logo.')),
                            name: v.pipe(v.string(), v.description('Seller name.')),
                          }),
                        ),
                      ),
                      v.description('Information on each seller.'),
                    ),
                  ),
                  shippingData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          address: v.pipe(
                            v.partial(
                              v.object({
                                addressId: v.pipe(v.string(), v.description('Address ID.')),
                                addressType: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Type of address. For example, `Residential` or `Pickup`.',
                                  ),
                                ),
                                city: v.pipe(
                                  v.string(),
                                  v.description('City of the shipping address.'),
                                ),
                                complement: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Complement to the shipping address, in case it applies.',
                                  ),
                                ),
                                country: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Three letter ISO code of the country of the shipping address.',
                                  ),
                                ),
                                geoCoordinates: v.pipe(
                                  v.array(v.number()),
                                  v.description(
                                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  ),
                                ),
                                isDisposable: v.pipe(
                                  v.boolean(),
                                  v.description('Indicates whether address is disposable.'),
                                ),
                                neighborhood: v.pipe(
                                  v.string(),
                                  v.description('Neighborhood of the shipping address.'),
                                ),
                                number: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Number of the building, house or apartment in the shipping address.',
                                  ),
                                ),
                                postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                receiverName: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Name of the person who is going to receive the order.',
                                  ),
                                ),
                                reference: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  ),
                                ),
                                state: v.pipe(
                                  v.string(),
                                  v.description('State of the shipping address.'),
                                ),
                                street: v.pipe(
                                  v.string(),
                                  v.description('Street of the shipping address.'),
                                ),
                              }),
                            ),
                            v.description('Address information.'),
                          ),
                          availableAddresses: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  addressType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                    ),
                                  ),
                                  city: v.pipe(
                                    v.string(),
                                    v.description('City of the shipping address.'),
                                  ),
                                  complement: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Complement to the shipping address, in case it applies.',
                                    ),
                                  ),
                                  country: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Three letter ISO code of the country of the shipping address.',
                                    ),
                                  ),
                                  geoCoordinates: v.pipe(
                                    v.array(v.number()),
                                    v.description(
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                    ),
                                  ),
                                  isDisposable: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether address is disposable.'),
                                  ),
                                  neighborhood: v.pipe(
                                    v.string(),
                                    v.description('Neighborhood of the shipping address.'),
                                  ),
                                  number: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Number of the building, house or apartment in the shipping address.',
                                    ),
                                  ),
                                  postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                  receiverName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Name of the person who is going to receive the order.',
                                    ),
                                  ),
                                  reference: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    ),
                                  ),
                                  state: v.pipe(
                                    v.string(),
                                    v.description('State of the shipping address.'),
                                  ),
                                  street: v.pipe(
                                    v.string(),
                                    v.description('Street of the shipping address.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with information on the available addresses for the order.',
                            ),
                          ),
                          logisticsInfo: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  deliveryChannels: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          id: v.pipe(
                                            v.string(),
                                            v.description('Delivery channel ID.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('List of available delivery channels.'),
                                  ),
                                  itemId: v.pipe(v.string(), v.description('Item ID.')),
                                  itemIndex: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Index corresponding to the position of the object in the `items` array.',
                                    ),
                                  ),
                                  selectedDeliveryChannel: v.pipe(
                                    v.string(),
                                    v.description('Delivery channel selected by the customer.'),
                                  ),
                                  selectedSla: v.pipe(
                                    v.string(),
                                    v.description('SLA selected by the customer.'),
                                  ),
                                  shipsTo: v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.string(),
                                        v.description('Three letter country code.'),
                                      ),
                                    ),
                                    v.description(
                                      'List of countries that the item may be shipped to.',
                                    ),
                                  ),
                                  slas: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          deliveryChannel: v.pipe(
                                            v.string(),
                                            v.description('Delivery channel.'),
                                          ),
                                          deliveryIds: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  courierId: v.pipe(
                                                    v.string(),
                                                    v.description('Courier ID.'),
                                                  ),
                                                  courierName: v.pipe(
                                                    v.string(),
                                                    v.description('Courier name.'),
                                                  ),
                                                  dockId: v.pipe(
                                                    v.string(),
                                                    v.description('Warehouse ID.'),
                                                  ),
                                                  quantity: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Quantity.'),
                                                  ),
                                                  warehouseId: v.pipe(
                                                    v.string(),
                                                    v.description('Warehouse ID.'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description('Information on each delivery ID.'),
                                          ),
                                          id: v.pipe(v.string(), v.description('SLA ID.')),
                                          listPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('List price in cents.'),
                                          ),
                                          lockTTL: v.pipe(
                                            v.string(),
                                            v.description('Estimate date of delivery.'),
                                          ),
                                          name: v.pipe(v.string(), v.description('SLA name.')),
                                          pickupDistance: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Pickup point distance.'),
                                          ),
                                          pickupPointId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Pickup point ID.'),
                                          ),
                                          pickupStoreInfo: v.pipe(
                                            v.partial(
                                              v.object({
                                                additionalInfo: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Additional information.'),
                                                ),
                                                address: v.pipe(
                                                  v.nullable(
                                                    v.partial(
                                                      v.object({
                                                        addressType: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Type of address. For example, `Residential` or `Pickup`.',
                                                          ),
                                                        ),
                                                        city: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'City of the shipping address.',
                                                          ),
                                                        ),
                                                        complement: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'Complement to the shipping address, in case it applies.',
                                                          ),
                                                        ),
                                                        country: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Three letter ISO code of the country of the shipping address.',
                                                          ),
                                                        ),
                                                        geoCoordinates: v.pipe(
                                                          v.array(v.number()),
                                                          v.description(
                                                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                                          ),
                                                        ),
                                                        neighborhood: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Neighborhood of the shipping address.',
                                                          ),
                                                        ),
                                                        number: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Number of the building, house or apartment in the shipping address.',
                                                          ),
                                                        ),
                                                        postalCode: v.pipe(
                                                          v.string(),
                                                          v.description('Postal code.'),
                                                        ),
                                                        reference: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                          ),
                                                        ),
                                                        state: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'State of the shipping address.',
                                                          ),
                                                        ),
                                                        street: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Street of the shipping address.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                  ),
                                                  v.description('Address information.'),
                                                ),
                                                dockId: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Corresponding dock ID.'),
                                                ),
                                                friendlyName: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Friendly name.'),
                                                ),
                                                isPickupStore: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Indicates whether it is the pickup store.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Information on the pickup store.'),
                                          ),
                                          polygonName: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Polygon name.'),
                                          ),
                                          price: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Price in cents.'),
                                          ),
                                          shippingEstimate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                                            ),
                                          ),
                                          shippingEstimateDate: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Shipping estimate date.'),
                                          ),
                                          tax: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Tax in cents.'),
                                          ),
                                          transitTime: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Transit time. For instance, "three business days" is represented `3bd`.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on available SLAs.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
                            ),
                          ),
                          selectedAddresses: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  addressType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                    ),
                                  ),
                                  city: v.pipe(
                                    v.string(),
                                    v.description('City of the shipping address.'),
                                  ),
                                  complement: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Complement to the shipping address, in case it applies.',
                                    ),
                                  ),
                                  country: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Three letter ISO code of the country of the shipping address.',
                                    ),
                                  ),
                                  geoCoordinates: v.pipe(
                                    v.array(v.number()),
                                    v.description(
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                    ),
                                  ),
                                  isDisposable: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether address is disposable.'),
                                  ),
                                  neighborhood: v.pipe(
                                    v.string(),
                                    v.description('Neighborhood of the shipping address.'),
                                  ),
                                  number: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Number of the building, house or apartment in the shipping address.',
                                    ),
                                  ),
                                  postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                  receiverName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Name of the person who is going to receive the order.',
                                    ),
                                  ),
                                  reference: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    ),
                                  ),
                                  state: v.pipe(
                                    v.string(),
                                    v.description('State of the shipping address.'),
                                  ),
                                  street: v.pipe(
                                    v.string(),
                                    v.description('Street of the shipping address.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with information on the selected addresses for the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Shipping information pertinent to the order.'),
                    ),
                  ),
                  storeId: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('ID of the store.')),
                  ),
                  storePreferencesData: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        "Object containing data from the store's configuration (stored in VTEX's License Manager).",
                      ),
                    ),
                  ),
                  subscriptionData: v.optional(
                    v.pipe(v.nullable(v.object({})), v.description('Subscription information.')),
                  ),
                  totalizers: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                      ),
                    ),
                  ),
                  userProfileId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Unique ID associated with the customer profile.'),
                    ),
                  ),
                  userType: v.optional(v.pipe(v.nullable(v.string()), v.description('User type.'))),
                  value: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                      ),
                    ),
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
    validator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    validator(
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
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
              schema: resolver(v.object({})),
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
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.pipe(v.optional(v.partial(v.object({})), {}), v.description('This object must be empty.')),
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
                v.object({
                  allowManualPrice: v.optional(
                    v.pipe(v.boolean(), v.description('Permission to modify item price manually.')),
                  ),
                  availableAccounts: v.optional(
                    v.pipe(v.array(v.string()), v.description('Available accounts.')),
                  ),
                  availableAddresses: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            addressId: v.pipe(v.string(), v.description('Address ID.')),
                            addressType: v.pipe(v.string(), v.description('Address type.')),
                            city: v.pipe(v.string(), v.description('City of the address.')),
                            complement: v.pipe(
                              v.nullable(v.string()),
                              v.description('Complement to the address.'),
                            ),
                            country: v.pipe(
                              v.string(),
                              v.description('Country of the address. ISO three-letter code.'),
                            ),
                            geoCoordinates: v.pipe(
                              v.array(v.string()),
                              v.description('List with the two geocoordinates.'),
                            ),
                            isDisposable: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether address is disposable.'),
                            ),
                            neighborhood: v.pipe(
                              v.string(),
                              v.description('Neighborhood of the address.'),
                            ),
                            number: v.pipe(v.string(), v.description('Number of the address.')),
                            receiverName: v.pipe(
                              v.string(),
                              v.description('Name of the receiver.'),
                            ),
                            reference: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Reference that may help in the location of the address.',
                              ),
                            ),
                            state: v.pipe(v.string(), v.description('State of the address.')),
                            street: v.pipe(v.string(), v.description('Street of the address.')),
                          }),
                        ),
                      ),
                      v.description('Information on each available address.'),
                    ),
                  ),
                  canEditData: v.optional(
                    v.pipe(v.boolean(), v.description('Data can be edited.')),
                  ),
                  clientPreferencesData: v.optional(
                    v.pipe(
                      v.object({
                        locale: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("Client's locale. Examples: `pt-BR` and `en-US`."),
                          ),
                        ),
                        optinNewsLetter: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            '`true` if the client opted to receive newsletter from the store.',
                          ),
                        ),
                      }),
                      v.description(
                        'Object containing preferences from the client who placed the order.',
                      ),
                    ),
                  ),
                  clientProfileData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          corporateDocument: v.pipe(
                            v.nullable(v.string()),
                            v.description('Corporate document, if the customer is a legal entity.'),
                          ),
                          corporateName: v.pipe(
                            v.nullable(v.string()),
                            v.description('Company name, if the customer is a legal entity.'),
                          ),
                          corporatePhone: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'Corporate phone number, if the customer is a legal entity.',
                            ),
                          ),
                          customerClass: v.pipe(
                            v.nullable(v.string()),
                            v.description('Customer class.'),
                          ),
                          document: v.pipe(
                            v.string(),
                            v.description('Document informed by the customer.'),
                          ),
                          documentType: v.pipe(
                            v.string(),
                            v.description('Type of the document informed by the customer.'),
                          ),
                          email: v.pipe(v.string(), v.description('Email address.')),
                          firstName: v.pipe(v.string(), v.description('First name.')),
                          isCorporate: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the customer is a legal entity.'),
                          ),
                          lastName: v.pipe(v.string(), v.description('Last name.')),
                          phone: v.pipe(v.string(), v.description('Phone number.')),
                          profileCompleteOnLoading: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether profile is complete on loading.'),
                          ),
                          profileErrorOnLoading: v.pipe(
                            v.nullable(v.boolean()),
                            v.description('Indicates whether profile presents error on loading.'),
                          ),
                          stateInscription: v.pipe(
                            v.nullable(v.string()),
                            v.description('State inscription, if the customer is a legal entity.'),
                          ),
                          tradeName: v.pipe(
                            v.nullable(v.string()),
                            v.description('Trade name, if the customer is a legal entity.'),
                          ),
                        }),
                      ),
                      v.description("Customer's profile information."),
                    ),
                  ),
                  commercialConditionData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Object containing commercial condition information.'),
                    ),
                  ),
                  customData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Customer additional information.'),
                    ),
                  ),
                  giftRegistryData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Gift registry list information.'),
                    ),
                  ),
                  hooksData: v.optional(
                    v.pipe(v.nullable(v.object({})), v.description('Hooks information.')),
                  ),
                  ignoreProfileData: v.optional(
                    v.pipe(v.boolean(), v.description('Ignore customer profile data.')),
                  ),
                  invoiceData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        "Object containing information pertinent to the order's invoice.",
                      ),
                    ),
                  ),
                  isCheckedIn: v.optional(
                    v.pipe(v.boolean(), v.description('Indicates whether order is checked in.')),
                  ),
                  itemMetadata: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          items: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                                  ean: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('European Article Number.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('Item ID.')),
                                  imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                                  name: v.pipe(v.string(), v.description('Product name.')),
                                  productId: v.pipe(v.string(), v.description('Product ID.')),
                                  refId: v.pipe(v.string(), v.description('Ref ID.')),
                                  seller: v.pipe(v.string(), v.description('Seller.')),
                                  skuName: v.pipe(v.string(), v.description('SKU name.')),
                                }),
                              ),
                            ),
                            v.description(
                              'List of objects containing metadata on each item in the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Item metadata.'),
                    ),
                  ),
                  items: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            additionalInfo: v.pipe(
                              v.partial(
                                v.object({
                                  brandId: v.pipe(v.string(), v.description('Brand ID.')),
                                  brandName: v.pipe(v.string(), v.description('Brand name.')),
                                  dimension: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Dimension.'),
                                  ),
                                  offeringInfo: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering information.'),
                                  ),
                                  offeringType: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering type.'),
                                  ),
                                  offeringTypeId: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering type ID.'),
                                  ),
                                }),
                              ),
                              v.description('Additional information.'),
                            ),
                            attachments: v.pipe(
                              v.array(v.string()),
                              v.description('Array containing information on attachments.'),
                            ),
                            availability: v.pipe(v.string(), v.description('Availability.')),
                            bundleItems: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Service identifier.'),
                                    ),
                                    name: v.pipe(v.string(), v.description('Service name.')),
                                    price: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Service price in cents.'),
                                    ),
                                    type: v.pipe(v.string(), v.description('Service type.')),
                                  }),
                                ),
                              ),
                              v.description(
                                'Information on services sold along with the SKU. Example: a gift package.',
                              ),
                            ),
                            detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                            ean: v.pipe(
                              v.nullable(v.string()),
                              v.description('European Article Number.'),
                            ),
                            id: v.pipe(v.string(), v.description('ID of the item.')),
                            imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                            isGift: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether item is a gift.'),
                            ),
                            listPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('List price in cents.'),
                            ),
                            manualPrice: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('Manual price in cents.'),
                            ),
                            manualPriceAppliedBy: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'User that applied the manual price, if that is the case.',
                              ),
                            ),
                            manufacturerCode: v.pipe(
                              v.nullable(v.string()),
                              v.description('Manufacturer code.'),
                            ),
                            measurementUnit: v.pipe(v.string(), v.description('Measurement unit.')),
                            modalType: v.pipe(v.nullable(v.string()), v.description('Modal type.')),
                            name: v.pipe(v.string(), v.description('Product name.')),
                            parentAssemblyBinding: v.pipe(
                              v.nullable(v.string()),
                              v.description('Parent assembly binding.'),
                            ),
                            parentItemIndex: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('Parent item index.'),
                            ),
                            preSaleDate: v.pipe(
                              v.nullable(v.string()),
                              v.description('Presale date.'),
                            ),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Price in cents.'),
                            ),
                            priceDefinition: v.pipe(
                              v.partial(
                                v.object({
                                  calculatedSellingPrice: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      "Item's calculated unitary selling price in cents.",
                                    ),
                                  ),
                                  sellingPrices: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          quantity: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Rounding quantity, meaning how many items are rounded to this value.',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Value in cents for that specific rounding.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                                    ),
                                  ),
                                  total: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Total value for all units of the item in cents.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Price information for all units of a specific item.'),
                            ),
                            priceTags: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    identifier: v.pipe(
                                      v.string(),
                                      v.description('Price tag identifier.'),
                                    ),
                                    isPercentual: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Indicates whether price tag value is applied through a percentage.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Price tag name.')),
                                    rawValue: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag raw value.'),
                                    ),
                                    value: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag value.'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              ),
                            ),
                            priceValidUntil: v.pipe(
                              v.string(),
                              v.description('Price expiration date and time.'),
                            ),
                            productCategories: v.pipe(
                              v.partial(
                                v.object({
                                  '{ID}': v.pipe(
                                    v.string(),
                                    v.description(
                                      'Product category corresponding to the ID in the field key.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Object, where each field is an ID from `productCategoryIds`.',
                              ),
                            ),
                            productCategoryIds: v.pipe(
                              v.string(),
                              v.description('Product category IDs.'),
                            ),
                            productId: v.pipe(v.string(), v.description('Product ID.')),
                            productRefId: v.pipe(v.string(), v.description('Product Ref ID.')),
                            quantity: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Quantity.'),
                            ),
                            refId: v.pipe(v.string(), v.description('Ref ID.')),
                            rewardValue: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Reward value in cents.'),
                            ),
                            seller: v.pipe(v.string(), v.description('Seller.')),
                            sellerChain: v.pipe(
                              v.array(v.pipe(v.string(), v.description('Seller.'))),
                              v.description(
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                              ),
                            ),
                            sellingPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                              ),
                            ),
                            skuName: v.pipe(v.string(), v.description('SKU name.')),
                            tax: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Tax value in cents.'),
                            ),
                            uniqueId: v.pipe(v.string(), v.description('Unique ID.')),
                            unitMultiplier: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Unit multiplier.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Information on each item in the order.'),
                    ),
                  ),
                  itemsOrdination: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          ascending: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the ordering is ascending.'),
                          ),
                          criteria: v.pipe(
                            v.string(),
                            v.description('Criteria adopted to order the items in the list.'),
                          ),
                        }),
                      ),
                      v.description(
                        'Object containing information about the ordering of items within the `orderForm`.',
                      ),
                    ),
                  ),
                  loggedIn: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Indicates whether the user is logged into the store.'),
                    ),
                  ),
                  marketingData: v.optional(
                    v.pipe(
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
                        utmMedium: v.pipe(
                          v.optional(v.string(), 'CPC'),
                          v.description('UTM medium.'),
                        ),
                        utmSource: v.pipe(
                          v.optional(v.string(), 'Facebook'),
                          v.description('UTM source.'),
                        ),
                        utmiCampaign: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_campaign-example'),
                          v.description('utmi_campaign (internal utm).'),
                        ),
                        utmiPage: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_page-example'),
                          v.description('utmi_page (internal utm).'),
                        ),
                        utmiPart: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_part-example'),
                          v.description('utmi_part (internal utm).'),
                        ),
                      }),
                      v.description(
                        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                      ),
                    ),
                  ),
                  messages: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Array containing an object for each message generated by our servers while processing the request.',
                      ),
                    ),
                  ),
                  openTextField: v.pipe(
                    v.optional(v.nullable(v.string()), 'open-text-example'),
                    v.description(
                      'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
                    ),
                  ),
                  orderFormId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the orderForm corresponding to a specific cart.'),
                    ),
                  ),
                  paymentData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          giftCards: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  balance: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Gift card balance in cents.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('Gift card ID.')),
                                  inUse: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether gift card is in use.'),
                                  ),
                                  isSpecialCard: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether gift card is special.'),
                                  ),
                                  name: v.pipe(v.string(), v.description('Gift card name.')),
                                  redemptionCode: v.pipe(
                                    v.string(),
                                    v.description('Gift card redemption code.'),
                                  ),
                                  value: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Gift card value in cents.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Gift card information, if it applies to the order.'),
                          ),
                          transactions: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  isActive: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether transaction is active.'),
                                  ),
                                  merchantName: v.pipe(v.string(), v.description('Merchant name.')),
                                  payments: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          accountId: v.pipe(
                                            v.string(),
                                            v.description('Account ID.'),
                                          ),
                                          bin: v.pipe(v.string(), v.description('Bin.')),
                                          installments: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Number of installments.'),
                                          ),
                                          paymentSystem: v.pipe(
                                            v.string(),
                                            v.description('Payment system.'),
                                          ),
                                          referenceValue: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Value including interest, in case it applies. Displayed in cents.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on each payment.'),
                                  ),
                                  sharedTransaction: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whather transaction is shared.'),
                                  ),
                                  transactionId: v.pipe(
                                    v.string(),
                                    v.description('Transaction ID.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Information on each transaction pertinent to the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description("Information on the order's payment."),
                    ),
                  ),
                  profileProvider: v.optional(
                    v.pipe(v.string(), v.description('Profile provider.')),
                  ),
                  ratesAndBenefitsData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          rateAndBenefitsIdentifiers: v.pipe(
                            v.array(v.string()),
                            v.description('List with rates and benefits identifiers.'),
                          ),
                          teaser: v.pipe(
                            v.array(v.string()),
                            v.description('List with rates and benefits teasers.'),
                          ),
                        }),
                      ),
                      v.description('Information on rates and benefits that apply to the order.'),
                    ),
                  ),
                  salesChannel: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Attribute created by the seller, in their VTEX store configuration.',
                      ),
                    ),
                  ),
                  selectableGifts: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description('Array containing the data of the item selected as a gift.'),
                    ),
                  ),
                  sellers: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('Seller ID.')),
                            logo: v.pipe(v.nullable(v.string()), v.description('Seller logo.')),
                            name: v.pipe(v.string(), v.description('Seller name.')),
                          }),
                        ),
                      ),
                      v.description('Information on each seller.'),
                    ),
                  ),
                  shippingData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          address: v.pipe(
                            v.partial(
                              v.object({
                                addressId: v.pipe(v.string(), v.description('Address ID.')),
                                addressType: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Type of address. For example, `Residential` or `Pickup`.',
                                  ),
                                ),
                                city: v.pipe(
                                  v.string(),
                                  v.description('City of the shipping address.'),
                                ),
                                complement: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Complement to the shipping address, in case it applies.',
                                  ),
                                ),
                                country: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Three letter ISO code of the country of the shipping address.',
                                  ),
                                ),
                                geoCoordinates: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'Array with two strings with geocoordinates, first latitude, then longitude.',
                                  ),
                                ),
                                isDisposable: v.pipe(
                                  v.boolean(),
                                  v.description('Indicates whether address is disposable.'),
                                ),
                                neighborhood: v.pipe(
                                  v.string(),
                                  v.description('Neighborhood of the shipping address.'),
                                ),
                                number: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Number of the building, house or apartment in the shipping address.',
                                  ),
                                ),
                                postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                receiverName: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Name of the person who is going to receive the order.',
                                  ),
                                ),
                                reference: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  ),
                                ),
                                state: v.pipe(
                                  v.string(),
                                  v.description('State of the shipping address.'),
                                ),
                                street: v.pipe(
                                  v.string(),
                                  v.description('Street of the shipping address.'),
                                ),
                              }),
                            ),
                            v.description('Address information.'),
                          ),
                          availableAddresses: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  addressType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                    ),
                                  ),
                                  city: v.pipe(
                                    v.string(),
                                    v.description('City of the shipping address.'),
                                  ),
                                  complement: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Complement to the shipping address, in case it applies.',
                                    ),
                                  ),
                                  country: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Three letter ISO code of the country of the shipping address.',
                                    ),
                                  ),
                                  geoCoordinates: v.pipe(
                                    v.array(v.string()),
                                    v.description(
                                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                                    ),
                                  ),
                                  isDisposable: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether address is disposable.'),
                                  ),
                                  neighborhood: v.pipe(
                                    v.string(),
                                    v.description('Neighborhood of the shipping address.'),
                                  ),
                                  number: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Number of the building, house or apartment in the shipping address.',
                                    ),
                                  ),
                                  postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                  receiverName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Name of the person who is going to receive the order.',
                                    ),
                                  ),
                                  reference: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    ),
                                  ),
                                  state: v.pipe(
                                    v.string(),
                                    v.description('State of the shipping address.'),
                                  ),
                                  street: v.pipe(
                                    v.string(),
                                    v.description('Street of the shipping address.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with information on the available addresses for the order.',
                            ),
                          ),
                          logisticsInfo: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  deliveryChannels: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          id: v.pipe(
                                            v.string(),
                                            v.description('Delivery channel ID.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('List of available delivery channels.'),
                                  ),
                                  itemId: v.pipe(v.string(), v.description('Item ID.')),
                                  itemIndex: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Index corresponding to the position of the object in the `items` array.',
                                    ),
                                  ),
                                  selectedDeliveryChannel: v.pipe(
                                    v.string(),
                                    v.description('Delivery channel selected by the customer.'),
                                  ),
                                  selectedSla: v.pipe(
                                    v.string(),
                                    v.description('SLA selected by the customer.'),
                                  ),
                                  shipsTo: v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.string(),
                                        v.description('Three letter country code.'),
                                      ),
                                    ),
                                    v.description(
                                      'List of countries that the item may be shipped to.',
                                    ),
                                  ),
                                  slas: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          deliveryChannel: v.pipe(
                                            v.string(),
                                            v.description('Delivery channel.'),
                                          ),
                                          deliveryIds: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  courierId: v.pipe(
                                                    v.string(),
                                                    v.description('Courier ID.'),
                                                  ),
                                                  courierName: v.pipe(
                                                    v.string(),
                                                    v.description('Courier name.'),
                                                  ),
                                                  dockId: v.pipe(
                                                    v.string(),
                                                    v.description('Warehouse ID.'),
                                                  ),
                                                  quantity: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Quantity.'),
                                                  ),
                                                  warehouseId: v.pipe(
                                                    v.string(),
                                                    v.description('Warehouse ID.'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description('Information on each delivery ID.'),
                                          ),
                                          id: v.pipe(v.string(), v.description('SLA ID.')),
                                          listPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('List price in cents.'),
                                          ),
                                          lockTTL: v.pipe(
                                            v.string(),
                                            v.description('Estimate date of delivery.'),
                                          ),
                                          name: v.pipe(v.string(), v.description('SLA name.')),
                                          pickupDistance: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Pickup point distance.'),
                                          ),
                                          pickupPointId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Pickup point ID.'),
                                          ),
                                          pickupStoreInfo: v.pipe(
                                            v.partial(
                                              v.object({
                                                additionalInfo: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Additional information.'),
                                                ),
                                                address: v.pipe(
                                                  v.nullable(
                                                    v.partial(
                                                      v.object({
                                                        addressType: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Type of address. For example, `Residential` or `Pickup`.',
                                                          ),
                                                        ),
                                                        city: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'City of the shipping address.',
                                                          ),
                                                        ),
                                                        complement: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'Complement to the shipping address, in case it applies.',
                                                          ),
                                                        ),
                                                        country: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Three letter ISO code of the country of the shipping address.',
                                                          ),
                                                        ),
                                                        geoCoordinates: v.pipe(
                                                          v.array(v.string()),
                                                          v.description(
                                                            'Array with two strings with geocoordinates, first latitude, then longitude.',
                                                          ),
                                                        ),
                                                        neighborhood: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Neighborhood of the shipping address.',
                                                          ),
                                                        ),
                                                        number: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Number of the building, house or apartment in the shipping address.',
                                                          ),
                                                        ),
                                                        postalCode: v.pipe(
                                                          v.string(),
                                                          v.description('Postal code.'),
                                                        ),
                                                        reference: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                          ),
                                                        ),
                                                        state: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'State of the shipping address.',
                                                          ),
                                                        ),
                                                        street: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Street of the shipping address.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                  ),
                                                  v.description('Address information.'),
                                                ),
                                                dockId: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Corresponding dock ID.'),
                                                ),
                                                friendlyName: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Friendly name.'),
                                                ),
                                                isPickupStore: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Indicates whether it is the pickup store.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Information on the pickup store.'),
                                          ),
                                          polygonName: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Polygon name.'),
                                          ),
                                          price: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Price in cents.'),
                                          ),
                                          shippingEstimate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                            ),
                                          ),
                                          shippingEstimateDate: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Shipping estimate date.'),
                                          ),
                                          tax: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Tax in cents.'),
                                          ),
                                          transitTime: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Transit time. For instance, "three business days" is represented as `3bd`.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on available SLAs.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
                            ),
                          ),
                          selectedAddresses: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  addressType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                    ),
                                  ),
                                  city: v.pipe(
                                    v.string(),
                                    v.description('City of the shipping address.'),
                                  ),
                                  complement: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Complement to the shipping address, in case it applies.',
                                    ),
                                  ),
                                  country: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Three letter ISO code of the country of the shipping address.',
                                    ),
                                  ),
                                  geoCoordinates: v.pipe(
                                    v.array(v.string()),
                                    v.description(
                                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                                    ),
                                  ),
                                  isDisposable: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether address is disposable.'),
                                  ),
                                  neighborhood: v.pipe(
                                    v.string(),
                                    v.description('Neighborhood of the shipping address.'),
                                  ),
                                  number: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Number of the building, house or apartment in the shipping address.',
                                    ),
                                  ),
                                  postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                  receiverName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Name of the person who is going to receive the order.',
                                    ),
                                  ),
                                  reference: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    ),
                                  ),
                                  state: v.pipe(
                                    v.string(),
                                    v.description('State of the shipping address.'),
                                  ),
                                  street: v.pipe(
                                    v.string(),
                                    v.description('Street of the shipping address.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with information on the selected addresses for the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Shipping information pertinent to the order.'),
                    ),
                  ),
                  storeId: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('ID of the store.')),
                  ),
                  storePreferencesData: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        "Object containing data from the store's configuration (stored in VTEX's License Manager).",
                      ),
                    ),
                  ),
                  subscriptionData: v.optional(
                    v.pipe(v.nullable(v.object({})), v.description('Subscription information.')),
                  ),
                  totalizers: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                      ),
                    ),
                  ),
                  userProfileId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Unique ID associated with the customer profile.'),
                    ),
                  ),
                  userType: v.optional(v.pipe(v.nullable(v.string()), v.description('User type.'))),
                  value: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Total value of the order without separating cents. For example, $24.99 is represented as `2499`.',
                      ),
                    ),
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
    validator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    validator(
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
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
      v.object({
        orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a'),
        itemIndex: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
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
                v.object({
                  allowManualPrice: v.optional(
                    v.pipe(v.boolean(), v.description('Permission to modify item price manually.')),
                  ),
                  availableAccounts: v.optional(
                    v.pipe(v.array(v.string()), v.description('Available accounts.')),
                  ),
                  availableAddresses: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            addressId: v.pipe(v.string(), v.description('Address ID.')),
                            addressType: v.pipe(v.string(), v.description('Address type.')),
                            city: v.pipe(v.string(), v.description('City of the address.')),
                            complement: v.pipe(
                              v.nullable(v.string()),
                              v.description('Complement to the address.'),
                            ),
                            country: v.pipe(
                              v.string(),
                              v.description('Country of the address. ISO three-letter code.'),
                            ),
                            geoCoordinates: v.pipe(
                              v.array(v.number()),
                              v.description(
                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                              ),
                            ),
                            isDisposable: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether address is disposable.'),
                            ),
                            neighborhood: v.pipe(
                              v.string(),
                              v.description('Neighborhood of the address.'),
                            ),
                            number: v.pipe(v.string(), v.description('Number of the address.')),
                            receiverName: v.pipe(
                              v.string(),
                              v.description('Name of the receiver.'),
                            ),
                            reference: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Reference that may help in the location of the address.',
                              ),
                            ),
                            state: v.pipe(v.string(), v.description('State of the address.')),
                            street: v.pipe(v.string(), v.description('Street of the address.')),
                          }),
                        ),
                      ),
                      v.description('Information on each available address.'),
                    ),
                  ),
                  canEditData: v.optional(
                    v.pipe(v.boolean(), v.description('Data can be edited.')),
                  ),
                  clientPreferencesData: v.optional(
                    v.pipe(
                      v.object({
                        locale: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("Client's locale. Examples: `pt-BR` and `en-US`."),
                          ),
                        ),
                        optinNewsLetter: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            '`true` if the client opted to receive newsletter from the store.',
                          ),
                        ),
                      }),
                      v.description(
                        'Object containing preferences from the client who placed the order.',
                      ),
                    ),
                  ),
                  clientProfileData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          corporateDocument: v.pipe(
                            v.nullable(v.string()),
                            v.description('Corporate document, if the customer is a legal entity.'),
                          ),
                          corporateName: v.pipe(
                            v.nullable(v.string()),
                            v.description('Company name, if the customer is a legal entity.'),
                          ),
                          corporatePhone: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'Corporate phone number, if the customer is a legal entity.',
                            ),
                          ),
                          customerClass: v.pipe(
                            v.nullable(v.string()),
                            v.description('Customer class.'),
                          ),
                          document: v.pipe(
                            v.string(),
                            v.description('Document informed by the customer.'),
                          ),
                          documentType: v.pipe(
                            v.string(),
                            v.description('Type of the document informed by the customer.'),
                          ),
                          email: v.pipe(v.string(), v.description('Email address.')),
                          firstName: v.pipe(v.string(), v.description('First name.')),
                          isCorporate: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the customer is a legal entity.'),
                          ),
                          lastName: v.pipe(v.string(), v.description('Last name.')),
                          phone: v.pipe(v.string(), v.description('Phone number.')),
                          profileCompleteOnLoading: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether profile is complete on loading.'),
                          ),
                          profileErrorOnLoading: v.pipe(
                            v.nullable(v.boolean()),
                            v.description('Indicates whether profile presents error on loading.'),
                          ),
                          stateInscription: v.pipe(
                            v.nullable(v.string()),
                            v.description('State inscription, if the customer is a legal entity.'),
                          ),
                          tradeName: v.pipe(
                            v.nullable(v.string()),
                            v.description('Trade name, if the customer is a legal entity.'),
                          ),
                        }),
                      ),
                      v.description("Customer's profile information."),
                    ),
                  ),
                  commercialConditionData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Object containing commercial condition information.'),
                    ),
                  ),
                  customData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Customer additional information.'),
                    ),
                  ),
                  giftRegistryData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description('Gift registry list information.'),
                    ),
                  ),
                  hooksData: v.optional(
                    v.pipe(v.nullable(v.object({})), v.description('Hooks information.')),
                  ),
                  ignoreProfileData: v.optional(
                    v.pipe(v.boolean(), v.description('Ignore customer profile data.')),
                  ),
                  invoiceData: v.optional(
                    v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        "Object containing information pertinent to the order's invoice.",
                      ),
                    ),
                  ),
                  isCheckedIn: v.optional(
                    v.pipe(v.boolean(), v.description('Indicates whether order is checked in.')),
                  ),
                  itemMetadata: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          items: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                                  ean: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('European Article Number.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('Item ID.')),
                                  imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                                  name: v.pipe(v.string(), v.description('Product name.')),
                                  productId: v.pipe(v.string(), v.description('Product ID.')),
                                  refId: v.pipe(v.string(), v.description('Ref ID.')),
                                  seller: v.pipe(v.string(), v.description('Seller.')),
                                  skuName: v.pipe(v.string(), v.description('SKU name.')),
                                }),
                              ),
                            ),
                            v.description(
                              'List of objects containing metadata on each item in the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Item metadata.'),
                    ),
                  ),
                  items: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            additionalInfo: v.pipe(
                              v.partial(
                                v.object({
                                  brandId: v.pipe(v.string(), v.description('Brand ID.')),
                                  brandName: v.pipe(v.string(), v.description('Brand name.')),
                                  dimension: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Dimension.'),
                                  ),
                                  offeringInfo: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering information.'),
                                  ),
                                  offeringType: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering type.'),
                                  ),
                                  offeringTypeId: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Offering type ID.'),
                                  ),
                                }),
                              ),
                              v.description('Additional information.'),
                            ),
                            attachments: v.pipe(
                              v.array(v.string()),
                              v.description('Array containing information on attachments.'),
                            ),
                            availability: v.pipe(v.string(), v.description('Availability.')),
                            bundleItems: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Service identifier.'),
                                    ),
                                    name: v.pipe(v.string(), v.description('Service name.')),
                                    price: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Service price in cents.'),
                                    ),
                                    type: v.pipe(v.string(), v.description('Service type.')),
                                  }),
                                ),
                              ),
                              v.description(
                                'Information on services sold along with the SKU. Example: a gift package.',
                              ),
                            ),
                            detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                            ean: v.pipe(
                              v.nullable(v.string()),
                              v.description('European Article Number.'),
                            ),
                            id: v.pipe(v.string(), v.description('ID of the item.')),
                            imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                            isGift: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether item is a gift.'),
                            ),
                            listPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('List price in cents.'),
                            ),
                            manualPrice: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('Manual price in cents.'),
                            ),
                            manualPriceAppliedBy: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'User that applied the manual price, if that is the case.',
                              ),
                            ),
                            manufacturerCode: v.pipe(
                              v.nullable(v.string()),
                              v.description('Manufacturer code.'),
                            ),
                            measurementUnit: v.pipe(v.string(), v.description('Measurement unit.')),
                            modalType: v.pipe(v.nullable(v.string()), v.description('Modal type.')),
                            name: v.pipe(v.string(), v.description('Product name.')),
                            parentAssemblyBinding: v.pipe(
                              v.nullable(v.string()),
                              v.description('Parent assembly binding.'),
                            ),
                            parentItemIndex: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('Parent item index.'),
                            ),
                            preSaleDate: v.pipe(
                              v.nullable(v.string()),
                              v.description('Presale date.'),
                            ),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Price in cents.'),
                            ),
                            priceDefinition: v.pipe(
                              v.partial(
                                v.object({
                                  calculatedSellingPrice: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      "Item's calculated unitary selling price in cents.",
                                    ),
                                  ),
                                  sellingPrices: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          quantity: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Rounding quantity, meaning how many items are rounded to this value.',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Value in cents for that specific rounding.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                                    ),
                                  ),
                                  total: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Total value for all units of the item in cents.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Price information for all units of a specific item.'),
                            ),
                            priceTags: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    identifier: v.pipe(
                                      v.string(),
                                      v.description('Price tag identifier.'),
                                    ),
                                    isPercentual: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Indicates whether price tag value is applied through a percentage.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Price tag name.')),
                                    rawValue: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag raw value.'),
                                    ),
                                    value: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag value.'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              ),
                            ),
                            priceValidUntil: v.pipe(
                              v.string(),
                              v.description('Price expiration date and time.'),
                            ),
                            productCategories: v.pipe(
                              v.partial(
                                v.object({
                                  '{ID}': v.pipe(
                                    v.string(),
                                    v.description(
                                      'Product category corresponding to the ID in the field key.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Object, where each field is an ID from `productCategoryIds`.',
                              ),
                            ),
                            productCategoryIds: v.pipe(
                              v.string(),
                              v.description('Product category IDs.'),
                            ),
                            productId: v.pipe(v.string(), v.description('Product ID.')),
                            productRefId: v.pipe(v.string(), v.description('Product Ref ID.')),
                            quantity: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Quantity.'),
                            ),
                            refId: v.pipe(v.string(), v.description('Ref ID.')),
                            rewardValue: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Reward value in cents.'),
                            ),
                            seller: v.pipe(v.string(), v.description('Seller.')),
                            sellerChain: v.pipe(
                              v.array(v.pipe(v.string(), v.description('Seller.'))),
                              v.description(
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                              ),
                            ),
                            sellingPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                              ),
                            ),
                            skuName: v.pipe(v.string(), v.description('SKU name.')),
                            tax: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Tax value in cents.'),
                            ),
                            uniqueId: v.pipe(v.string(), v.description('Unique ID.')),
                            unitMultiplier: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Unit multiplier.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Information on each item in the order.'),
                    ),
                  ),
                  itemsOrdination: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          ascending: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the ordering is ascending.'),
                          ),
                          criteria: v.pipe(
                            v.string(),
                            v.description('Criteria adopted to order the items in the list.'),
                          ),
                        }),
                      ),
                      v.description(
                        'Object containing information about the ordering of items within the orderForm.',
                      ),
                    ),
                  ),
                  loggedIn: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Indicates whether the user is logged into the store.'),
                    ),
                  ),
                  marketingData: v.optional(
                    v.pipe(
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
                        utmMedium: v.pipe(
                          v.optional(v.string(), 'CPC'),
                          v.description('UTM medium.'),
                        ),
                        utmSource: v.pipe(
                          v.optional(v.string(), 'Facebook'),
                          v.description('UTM source.'),
                        ),
                        utmiCampaign: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_campaign-example'),
                          v.description('utmi_campaign (internal utm).'),
                        ),
                        utmiPage: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_page-example'),
                          v.description('utmi_page (internal utm)'),
                        ),
                        utmiPart: v.pipe(
                          v.optional(v.nullable(v.string()), 'utmi_part-example'),
                          v.description('utmi_part (internal utm).'),
                        ),
                      }),
                      v.description(
                        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                      ),
                    ),
                  ),
                  messages: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Array containing an object for each message generated by our servers while processing the request.',
                      ),
                    ),
                  ),
                  openTextField: v.pipe(
                    v.optional(v.nullable(v.string()), 'open-text-example'),
                    v.description(
                      'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
                    ),
                  ),
                  orderFormId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the orderForm corresponding to a specific cart.'),
                    ),
                  ),
                  paymentData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          giftCards: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  balance: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Gift card balance in cents.'),
                                  ),
                                  id: v.pipe(v.string(), v.description('Gift card ID.')),
                                  inUse: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether gift card is in use.'),
                                  ),
                                  isSpecialCard: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether gift card is special.'),
                                  ),
                                  name: v.pipe(v.string(), v.description('Gift card name.')),
                                  redemptionCode: v.pipe(
                                    v.string(),
                                    v.description('Gift card redemption code.'),
                                  ),
                                  value: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Gift card value in cents.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Gift card information, if it applies to the order.'),
                          ),
                          transactions: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  isActive: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether transaction is active.'),
                                  ),
                                  merchantName: v.pipe(v.string(), v.description('Merchant name.')),
                                  payments: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          accountId: v.pipe(
                                            v.string(),
                                            v.description('Account ID.'),
                                          ),
                                          bin: v.pipe(v.string(), v.description('Bin.')),
                                          installments: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Number of installments.'),
                                          ),
                                          paymentSystem: v.pipe(
                                            v.string(),
                                            v.description('Payment system.'),
                                          ),
                                          referenceValue: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Value including interest, in case it applies. Displayed in cents.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on each payment.'),
                                  ),
                                  sharedTransaction: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whather transaction is shared.'),
                                  ),
                                  transactionId: v.pipe(
                                    v.string(),
                                    v.description('Transaction ID.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Information on each transaction pertinent to the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description("Information on the order's payment."),
                    ),
                  ),
                  profileProvider: v.optional(
                    v.pipe(v.string(), v.description('Profile provider.')),
                  ),
                  ratesAndBenefitsData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          rateAndBenefitsIdentifiers: v.pipe(
                            v.array(v.string()),
                            v.description('List with rates and benefits identifiers.'),
                          ),
                          teaser: v.pipe(
                            v.array(v.string()),
                            v.description('List with rates and benefits teasers.'),
                          ),
                        }),
                      ),
                      v.description('Information on rates and benefits that apply to the order.'),
                    ),
                  ),
                  salesChannel: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Attribute created by the seller, in their VTEX store configuration.',
                      ),
                    ),
                  ),
                  selectableGifts: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description('Array containing the data of the item selected as a gift.'),
                    ),
                  ),
                  sellers: v.optional(
                    v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('Seller ID.')),
                            logo: v.pipe(v.nullable(v.string()), v.description('Seller logo.')),
                            name: v.pipe(v.string(), v.description('Seller name.')),
                          }),
                        ),
                      ),
                      v.description('Information on each seller.'),
                    ),
                  ),
                  shippingData: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          address: v.pipe(
                            v.partial(
                              v.object({
                                addressId: v.pipe(v.string(), v.description('Address ID.')),
                                addressType: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Type of address. For example, `Residential` or `Pickup`.',
                                  ),
                                ),
                                city: v.pipe(
                                  v.string(),
                                  v.description('City of the shipping address.'),
                                ),
                                complement: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Complement to the shipping address, in case it applies.',
                                  ),
                                ),
                                country: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Three letter ISO code of the country of the shipping address.',
                                  ),
                                ),
                                geoCoordinates: v.pipe(
                                  v.array(v.number()),
                                  v.description(
                                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  ),
                                ),
                                isDisposable: v.pipe(
                                  v.boolean(),
                                  v.description('Indicates whether address is disposable.'),
                                ),
                                neighborhood: v.pipe(
                                  v.string(),
                                  v.description('Neighborhood of the shipping address.'),
                                ),
                                number: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Number of the building, house or apartment in the shipping address.',
                                  ),
                                ),
                                postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                receiverName: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Name of the person who is going to receive the order.',
                                  ),
                                ),
                                reference: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  ),
                                ),
                                state: v.pipe(
                                  v.string(),
                                  v.description('State of the shipping address.'),
                                ),
                                street: v.pipe(
                                  v.string(),
                                  v.description('Street of the shipping address.'),
                                ),
                              }),
                            ),
                            v.description('Address information.'),
                          ),
                          availableAddresses: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  addressType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                    ),
                                  ),
                                  city: v.pipe(
                                    v.string(),
                                    v.description('City of the shipping address.'),
                                  ),
                                  complement: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Complement to the shipping address, in case it applies.',
                                    ),
                                  ),
                                  country: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Three letter ISO code of the country of the shipping address.',
                                    ),
                                  ),
                                  geoCoordinates: v.pipe(
                                    v.array(v.number()),
                                    v.description(
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                    ),
                                  ),
                                  isDisposable: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether address is disposable.'),
                                  ),
                                  neighborhood: v.pipe(
                                    v.string(),
                                    v.description('Neighborhood of the shipping address.'),
                                  ),
                                  number: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Number of the building, house or apartment in the shipping address.',
                                    ),
                                  ),
                                  postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                  receiverName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Name of the person who is going to receive the order.',
                                    ),
                                  ),
                                  reference: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    ),
                                  ),
                                  state: v.pipe(
                                    v.string(),
                                    v.description('State of the shipping address.'),
                                  ),
                                  street: v.pipe(
                                    v.string(),
                                    v.description('Street of the shipping address.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with information on the available addresses for the order.',
                            ),
                          ),
                          logisticsInfo: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  deliveryChannels: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          id: v.pipe(
                                            v.string(),
                                            v.description('Delivery channel ID.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('List of available delivery channels.'),
                                  ),
                                  itemId: v.pipe(v.string(), v.description('Item ID.')),
                                  itemIndex: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Index corresponding to the position of the object in the `items` array.',
                                    ),
                                  ),
                                  selectedDeliveryChannel: v.pipe(
                                    v.string(),
                                    v.description('Delivery channel selected by the customer.'),
                                  ),
                                  selectedSla: v.pipe(
                                    v.string(),
                                    v.description('SLA selected by the customer.'),
                                  ),
                                  shipsTo: v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.string(),
                                        v.description('Three letter country code.'),
                                      ),
                                    ),
                                    v.description(
                                      'List of countries that the item may be shipped to.',
                                    ),
                                  ),
                                  slas: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          deliveryChannel: v.pipe(
                                            v.string(),
                                            v.description('Delivery channel.'),
                                          ),
                                          deliveryIds: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  courierId: v.pipe(
                                                    v.string(),
                                                    v.description('Courier ID.'),
                                                  ),
                                                  courierName: v.pipe(
                                                    v.string(),
                                                    v.description('Courier name.'),
                                                  ),
                                                  dockId: v.pipe(
                                                    v.string(),
                                                    v.description('Warehouse ID.'),
                                                  ),
                                                  quantity: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Quantity.'),
                                                  ),
                                                  warehouseId: v.pipe(
                                                    v.string(),
                                                    v.description('Warehouse ID.'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description('Information on each delivery ID.'),
                                          ),
                                          id: v.pipe(v.string(), v.description('SLA ID.')),
                                          listPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('List price in cents.'),
                                          ),
                                          lockTTL: v.pipe(
                                            v.string(),
                                            v.description('Estimate date of delivery.'),
                                          ),
                                          name: v.pipe(v.string(), v.description('SLA name.')),
                                          pickupDistance: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Pickup point distance.'),
                                          ),
                                          pickupPointId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Pickup point ID.'),
                                          ),
                                          pickupStoreInfo: v.pipe(
                                            v.partial(
                                              v.object({
                                                additionalInfo: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Additional information.'),
                                                ),
                                                address: v.pipe(
                                                  v.nullable(
                                                    v.partial(
                                                      v.object({
                                                        addressType: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Type of address. For example, `Residential` or `Pickup`.',
                                                          ),
                                                        ),
                                                        city: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'City of the shipping address.',
                                                          ),
                                                        ),
                                                        complement: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'Complement to the shipping address, in case it applies.',
                                                          ),
                                                        ),
                                                        country: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Three letter ISO code of the country of the shipping address.',
                                                          ),
                                                        ),
                                                        geoCoordinates: v.pipe(
                                                          v.array(v.number()),
                                                          v.description(
                                                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                                          ),
                                                        ),
                                                        neighborhood: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Neighborhood of the shipping address.',
                                                          ),
                                                        ),
                                                        number: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Number of the building, house or apartment in the shipping address.',
                                                          ),
                                                        ),
                                                        postalCode: v.pipe(
                                                          v.string(),
                                                          v.description('Postal code.'),
                                                        ),
                                                        reference: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                          ),
                                                        ),
                                                        state: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'State of the shipping address.',
                                                          ),
                                                        ),
                                                        street: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Street of the shipping address.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                  ),
                                                  v.description('Address information.'),
                                                ),
                                                dockId: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Corresponding dock ID.'),
                                                ),
                                                friendlyName: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Friendly name.'),
                                                ),
                                                isPickupStore: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Indicates whether it is the pickup store.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Information on the pickup store.'),
                                          ),
                                          polygonName: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Polygon name.'),
                                          ),
                                          price: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Price in cents.'),
                                          ),
                                          shippingEstimate: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                                            ),
                                          ),
                                          shippingEstimateDate: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Shipping estimate date.'),
                                          ),
                                          tax: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Tax in cents.'),
                                          ),
                                          transitTime: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Transit time. For instance, "three business days" is represented `3bd`.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('Information on available SLAs.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
                            ),
                          ),
                          selectedAddresses: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  addressId: v.pipe(v.string(), v.description('Address ID.')),
                                  addressType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                    ),
                                  ),
                                  city: v.pipe(
                                    v.string(),
                                    v.description('City of the shipping address.'),
                                  ),
                                  complement: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Complement to the shipping address, in case it applies.',
                                    ),
                                  ),
                                  country: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Three letter ISO code of the country of the shipping address.',
                                    ),
                                  ),
                                  geoCoordinates: v.pipe(
                                    v.array(v.number()),
                                    v.description(
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                    ),
                                  ),
                                  isDisposable: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether address is disposable.'),
                                  ),
                                  neighborhood: v.pipe(
                                    v.string(),
                                    v.description('Neighborhood of the shipping address.'),
                                  ),
                                  number: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Number of the building, house or apartment in the shipping address.',
                                    ),
                                  ),
                                  postalCode: v.pipe(v.string(), v.description('Postal code.')),
                                  receiverName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Name of the person who is going to receive the order.',
                                    ),
                                  ),
                                  reference: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                    ),
                                  ),
                                  state: v.pipe(
                                    v.string(),
                                    v.description('State of the shipping address.'),
                                  ),
                                  street: v.pipe(
                                    v.string(),
                                    v.description('Street of the shipping address.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'Array with information on the selected addresses for the order.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Shipping information pertinent to the order.'),
                    ),
                  ),
                  storeId: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('ID of the store.')),
                  ),
                  storePreferencesData: v.optional(
                    v.pipe(
                      v.object({}),
                      v.description(
                        "Object containing data from the store's configuration (stored in VTEX's License Manager).",
                      ),
                    ),
                  ),
                  subscriptionData: v.optional(
                    v.pipe(v.nullable(v.object({})), v.description('Subscription information.')),
                  ),
                  totalizers: v.optional(
                    v.pipe(
                      v.array(v.any()),
                      v.description(
                        'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
                      ),
                    ),
                  ),
                  userProfileId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Unique ID associated with the customer profile.'),
                    ),
                  ),
                  userType: v.optional(v.pipe(v.nullable(v.string()), v.description('User type.'))),
                  value: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                      ),
                    ),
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
    validator(
      'param',
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.pipe(v.optional(v.partial(v.object({})), {}), v.description('This object must be empty.')),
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
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
              schema: resolver(v.object({})),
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
      v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    country: v.pipe(
                      v.string(),
                      v.description(
                        'Three letter ISO code of the country of the shipping address.',
                      ),
                    ),
                    items: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            availability: v.pipe(v.string(), v.description('Availability.')),
                            id: v.pipe(v.string(), v.description('ID of the item.')),
                            listPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('List price in cents.'),
                            ),
                            measurementUnit: v.pipe(v.string(), v.description('Measurement unit.')),
                            offerings: v.pipe(
                              v.array(v.any()),
                              v.description('Array containing offering information.'),
                            ),
                            parentAssemblyBinding: v.pipe(
                              v.nullable(v.string()),
                              v.description('Parent assembly binding.'),
                            ),
                            parentItemIndex: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description('Parent item index.'),
                            ),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Price in cents.'),
                            ),
                            priceDefinition: v.pipe(
                              v.partial(
                                v.object({
                                  calculatedSellingPrice: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      "Item's calculated unitary selling price in cents.",
                                    ),
                                  ),
                                  sellingPrices: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          quantity: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Rounding quantity, meaning how many items are rounded to this value.',
                                            ),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Value in cents for that specific rounding.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                                    ),
                                  ),
                                  total: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Total value for all units of the item in cents.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Price information for all units of a specific item.'),
                            ),
                            priceTags: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    identifier: v.pipe(
                                      v.string(),
                                      v.description('Price tag identifier.'),
                                    ),
                                    isPercentual: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Indicates whether price tag value is applied through a percentage.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Price tag name.')),
                                    owner: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Identification of the responsible for the price tag.',
                                      ),
                                    ),
                                    rawValue: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag raw value.'),
                                    ),
                                    value: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price tag value.'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                              ),
                            ),
                            priceValidUntil: v.pipe(
                              v.string(),
                              v.description('Price expiration date and time.'),
                            ),
                            quantity: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The quantity of the item the cart.'),
                            ),
                            requestIndex: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Request index information.'),
                            ),
                            rewardValue: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Reward value in cents.'),
                            ),
                            seller: v.pipe(
                              v.string(),
                              v.description('The seller responsible for the SKU.'),
                            ),
                            sellerChain: v.pipe(
                              v.array(v.pipe(v.string(), v.description('Seller.'))),
                              v.description(
                                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                              ),
                            ),
                            sellingPrice: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                              ),
                            ),
                            tax: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Tax value in cents.'),
                            ),
                            unitMultiplier: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Unit multiplier.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Information on each item in the cart.'),
                    ),
                    logisticsInfo: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            addressId: v.pipe(v.nullable(v.string()), v.description('Address ID.')),
                            deliveryChannels: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Delivery channel ID.')),
                                  }),
                                ),
                              ),
                              v.description('List of available delivery channels.'),
                            ),
                            itemIndex: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Index of item in items array.'),
                            ),
                            itemMetadata: v.pipe(
                              v.partial(
                                v.object({
                                  items: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          assemblyOptions: v.pipe(
                                            v.partial(
                                              v.object({
                                                composition: v.pipe(
                                                  v.nullable(v.string()),
                                                  v.description('Composition information.'),
                                                ),
                                                id: v.pipe(v.string(), v.description('Item ID.')),
                                                inputValues: v.pipe(
                                                  v.object({}),
                                                  v.description('Input values information.'),
                                                ),
                                                name: v.pipe(
                                                  v.string(),
                                                  v.description('Item name.'),
                                                ),
                                                required: v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Indicates whether the item is required.',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Assembly options information.'),
                                          ),
                                          id: v.pipe(v.string(), v.description('Item ID.')),
                                          seller: v.pipe(v.string(), v.description('Seller.')),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'List of objects containing metadata on each item in the order.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Item metadata.'),
                            ),
                            messages: v.pipe(
                              v.array(v.any()),
                              v.description(
                                'Array containing an object for each message generated by our servers while processing the request.',
                              ),
                            ),
                            pickupPoints: v.pipe(
                              v.array(v.any()),
                              v.description('Array containing pickup points information.'),
                            ),
                            purchaseConditions: v.pipe(
                              v.partial(
                                v.object({
                                  itemPurchaseConditions: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          id: v.pipe(v.string(), v.description('Item ID.')),
                                          listPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('List price in cents.'),
                                          ),
                                          price: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Price in cents.'),
                                          ),
                                          seller: v.pipe(v.string(), v.description('Seller.')),
                                          sellerChain: v.pipe(
                                            v.array(v.any()),
                                            v.description(
                                              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                                            ),
                                          ),
                                          slas: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  availableDeliveryWindows: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        endDateUtc: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Delivery window ending day and time in UTC.',
                                                          ),
                                                        ),
                                                        lisPrice: v.pipe(
                                                          v.pipe(v.number(), v.integer()),
                                                          v.description(
                                                            'Delivery window list price.',
                                                          ),
                                                        ),
                                                        price: v.pipe(
                                                          v.pipe(v.number(), v.integer()),
                                                          v.description('Delivery window price.'),
                                                        ),
                                                        startDateUtc: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Delivery window starting day and time in UTC.',
                                                          ),
                                                        ),
                                                        tax: v.pipe(
                                                          v.pipe(v.number(), v.integer()),
                                                          v.description('Delivery window tax.'),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'This object contains information about the delivery window available to the shopper.',
                                                    ),
                                                  ),
                                                  deliveryChannel: v.pipe(
                                                    v.string(),
                                                    v.description('Delivery channel.'),
                                                  ),
                                                  deliveryIds: v.pipe(
                                                    v.array(
                                                      v.partial(
                                                        v.object({
                                                          courierId: v.pipe(
                                                            v.string(),
                                                            v.description('Courier ID.'),
                                                          ),
                                                          courierName: v.pipe(
                                                            v.string(),
                                                            v.description('Courier name.'),
                                                          ),
                                                          dockId: v.pipe(
                                                            v.string(),
                                                            v.description('Warehouse ID.'),
                                                          ),
                                                          quantity: v.pipe(
                                                            v.pipe(v.number(), v.integer()),
                                                            v.description('Quantity.'),
                                                          ),
                                                          warehouseId: v.pipe(
                                                            v.string(),
                                                            v.description('Warehouse ID.'),
                                                          ),
                                                        }),
                                                      ),
                                                    ),
                                                    v.description(
                                                      'Information on each delivery ID.',
                                                    ),
                                                  ),
                                                  deliveryWindow: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        endDateUtc: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Delivery window ending day and time in UTC.',
                                                          ),
                                                        ),
                                                        lisPrice: v.pipe(
                                                          v.pipe(v.number(), v.integer()),
                                                          v.description(
                                                            'Delivery window list price.',
                                                          ),
                                                        ),
                                                        price: v.pipe(
                                                          v.pipe(v.number(), v.integer()),
                                                          v.description('Delivery window price.'),
                                                        ),
                                                        startDateUtc: v.pipe(
                                                          v.string(),
                                                          v.description(
                                                            'Delivery window starting day and time in UTC.',
                                                          ),
                                                        ),
                                                        tax: v.pipe(
                                                          v.pipe(v.number(), v.integer()),
                                                          v.description('Delivery window tax.'),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                                    ),
                                                  ),
                                                  id: v.pipe(v.string(), v.description('SLA ID.')),
                                                  listPrice: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('List price in cents.'),
                                                  ),
                                                  lockTTL: v.pipe(
                                                    v.string(),
                                                    v.description('Estimate date of delivery.'),
                                                  ),
                                                  name: v.pipe(
                                                    v.string(),
                                                    v.description('SLA name.'),
                                                  ),
                                                  pickupDistance: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Pickup point distance.'),
                                                  ),
                                                  pickupPointId: v.pipe(
                                                    v.nullable(v.string()),
                                                    v.description('Pickup point ID.'),
                                                  ),
                                                  pickupStoreInfo: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        additionalInfo: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description('Additional information.'),
                                                        ),
                                                        address: v.pipe(
                                                          v.nullable(v.object({})),
                                                          v.description('Address information.'),
                                                        ),
                                                        dockId: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description('Corresponding dock ID.'),
                                                        ),
                                                        friendlyName: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description('Friendly name.'),
                                                        ),
                                                        isPickupStore: v.pipe(
                                                          v.boolean(),
                                                          v.description(
                                                            'Indicates whether it is the pickup store.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Information on the pickup store.',
                                                    ),
                                                  ),
                                                  polygonName: v.pipe(
                                                    v.nullable(v.string()),
                                                    v.description('Polygon name.'),
                                                  ),
                                                  price: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Price in cents.'),
                                                  ),
                                                  shippingEstimate: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                                    ),
                                                  ),
                                                  shippingEstimateDate: v.pipe(
                                                    v.nullable(v.string()),
                                                    v.description('Shipping estimate date.'),
                                                  ),
                                                  tax: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Tax in cents.'),
                                                  ),
                                                  transitTime: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'Transit time. For instance, "three business days" is represented as `3bd`.',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description('Information on available SLAs.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'List of objects containing purchase condition information on each item in the order.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Purchase conditions information.'),
                            ),
                            quantity: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Quantity.'),
                            ),
                            selectedDeliveryChannel: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                              ),
                            ),
                            selectedSla: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Selected SLA. For example, `"normal"` or `"express"`.',
                              ),
                            ),
                            shipsTo: v.pipe(
                              v.array(v.any()),
                              v.description('List of countries that the item may be shipped to.'),
                            ),
                            slas: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    availableDeliveryWindows: v.pipe(
                                      v.partial(
                                        v.object({
                                          endDateUtc: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Delivery window ending day and time in UTC.',
                                            ),
                                          ),
                                          lisPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window list price.'),
                                          ),
                                          price: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window price.'),
                                          ),
                                          startDateUtc: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Delivery window starting day and time in UTC.',
                                            ),
                                          ),
                                          tax: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window tax.'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'This object contains information about the delivery window available to the shopper.',
                                      ),
                                    ),
                                    deliveryChannel: v.pipe(
                                      v.string(),
                                      v.description('Delivery channel.'),
                                    ),
                                    deliveryIds: v.pipe(
                                      v.array(
                                        v.partial(
                                          v.object({
                                            courierId: v.pipe(
                                              v.string(),
                                              v.description('Courier ID.'),
                                            ),
                                            courierName: v.pipe(
                                              v.string(),
                                              v.description('Courier name.'),
                                            ),
                                            dockId: v.pipe(
                                              v.string(),
                                              v.description('Warehouse ID.'),
                                            ),
                                            quantity: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Quantity.'),
                                            ),
                                            warehouseId: v.pipe(
                                              v.string(),
                                              v.description('Warehouse ID.'),
                                            ),
                                          }),
                                        ),
                                      ),
                                      v.description('Information on each delivery ID.'),
                                    ),
                                    deliveryWindow: v.pipe(
                                      v.partial(
                                        v.object({
                                          endDateUtc: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Delivery window ending day and time in UTC.',
                                            ),
                                          ),
                                          lisPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window list price.'),
                                          ),
                                          price: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window price.'),
                                          ),
                                          startDateUtc: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Delivery window starting day and time in UTC.',
                                            ),
                                          ),
                                          tax: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Delivery window tax.'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                      ),
                                    ),
                                    id: v.pipe(v.string(), v.description('SLA ID.')),
                                    listPrice: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('List price in cents.'),
                                    ),
                                    lockTTL: v.pipe(
                                      v.string(),
                                      v.description('Estimate date of delivery.'),
                                    ),
                                    name: v.pipe(v.string(), v.description('SLA name.')),
                                    pickupDistance: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Pickup point distance.'),
                                    ),
                                    pickupPointId: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Pickup point ID.'),
                                    ),
                                    pickupStoreInfo: v.pipe(
                                      v.partial(
                                        v.object({
                                          additionalInfo: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Additional information.'),
                                          ),
                                          address: v.pipe(
                                            v.nullable(v.object({})),
                                            v.description('Address information.'),
                                          ),
                                          dockId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Corresponding dock ID.'),
                                          ),
                                          friendlyName: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Friendly name.'),
                                          ),
                                          isPickupStore: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indicates whether it is the pickup store.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('Information on the pickup store.'),
                                    ),
                                    polygonName: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Polygon name.'),
                                    ),
                                    price: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price in cents.'),
                                    ),
                                    shippingEstimate: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                      ),
                                    ),
                                    shippingEstimateDate: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Shipping estimate date.'),
                                    ),
                                    tax: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Tax in cents.'),
                                    ),
                                    transitTime: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Transit time. For instance, "three business days" is represented as `3bd`.',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Information on available SLAs.'),
                            ),
                            subscriptionData: v.pipe(
                              v.nullable(v.object({})),
                              v.description('Subscription information.'),
                            ),
                            totals: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Total ID.')),
                                    name: v.pipe(v.string(), v.description('Total name.')),
                                    value: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Total value.'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Information on order totals.'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Array with logistics information on each item of the `items` array in the `orderForm`.',
                      ),
                    ),
                    marketingData: v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
                      ),
                    ),
                    paymentData: v.pipe(
                      v.partial(
                        v.object({
                          availableAccounts: v.pipe(
                            v.array(v.any()),
                            v.description('Available accounts.'),
                          ),
                          availableAssociations: v.pipe(
                            v.object({}),
                            v.description('Available associations.'),
                          ),
                          availableTokens: v.pipe(
                            v.array(v.any()),
                            v.description('Available tokens.'),
                          ),
                          giftCardMessages: v.pipe(
                            v.array(v.any()),
                            v.description('Array of gift card messages.'),
                          ),
                          giftCards: v.pipe(
                            v.array(v.any()),
                            v.description('Gift card information, if it applies to the order.'),
                          ),
                          installmentOptions: v.pipe(
                            v.partial(
                              v.object({
                                bin: v.pipe(v.nullable(v.string()), v.description('Bin.')),
                                installments: v.pipe(
                                  v.partial(
                                    v.object({
                                      count: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Count information.'),
                                      ),
                                      hasInterestRate: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Indicates whether the payment has interest.',
                                        ),
                                      ),
                                      interestRate: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Interest rate value.'),
                                      ),
                                      sellerMerchantInstallments: v.pipe(
                                        v.array(v.any()),
                                        v.description('Seller merchant installments information.'),
                                      ),
                                      total: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                                        ),
                                      ),
                                      value: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Value of the order without the interest rate. The value is shown without separating cents.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Installments information.'),
                                ),
                                paymentGroupName: v.pipe(
                                  v.string(),
                                  v.description('Payment group name.'),
                                ),
                                paymentName: v.pipe(v.string(), v.description('Payment name.')),
                                paymentSystem: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Payment system identification.'),
                                ),
                                value: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Total value assigned to this payment.'),
                                ),
                              }),
                            ),
                            v.description('Installment options information.'),
                          ),
                          paymentSystems: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  availablePayments: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Availability of payment.'),
                                  ),
                                  description: v.pipe(v.string(), v.description('Description.')),
                                  displayDocument: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether a document is shown.'),
                                  ),
                                  dueDate: v.pipe(v.string(), v.description('Payment due date.')),
                                  groupName: v.pipe(
                                    v.string(),
                                    v.description('Payment group name.'),
                                  ),
                                  id: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Payment system ID.'),
                                  ),
                                  isCustom: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether it is custom.'),
                                  ),
                                  name: v.pipe(v.string(), v.description('Payment system name.')),
                                  requiresAuthentication: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Indicates whether a authentication is required.',
                                    ),
                                  ),
                                  requiresDocument: v.pipe(
                                    v.boolean(),
                                    v.description('Indicates whether a document is required.'),
                                  ),
                                  stringId: v.pipe(v.string(), v.description('String ID.')),
                                  template: v.pipe(v.string(), v.description('Template.')),
                                  validator: v.pipe(
                                    v.nullable(v.object({})),
                                    v.description('Payment system validator.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Information on payment systems.'),
                          ),
                          payments: v.pipe(
                            v.array(v.any()),
                            v.description('Information on each payment.'),
                          ),
                        }),
                      ),
                      v.description('Payment data information.'),
                    ),
                    postalCode: v.pipe(v.nullable(v.string()), v.description('Postal Code.')),
                    ratesAndBenefitsData: v.pipe(
                      v.partial(
                        v.object({
                          rateAndBenefitsIdentifiers: v.pipe(
                            v.array(v.any()),
                            v.description('List with rates and benefits identifiers.'),
                          ),
                          teaser: v.pipe(
                            v.array(v.any()),
                            v.description('List with rates and benefits teasers.'),
                          ),
                        }),
                      ),
                      v.description('Information on rates and benefits that apply to the order.'),
                    ),
                    selectableGifts: v.pipe(
                      v.array(v.any()),
                      v.description('Array containing the data of the item selected as a gift.'),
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
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    orderForm: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'This is `null` since this request does not depend on any previously existing orderForm information in the platform.',
                      ),
                    ),
                    orders: v.pipe(
                      v.array(
                        v.object({
                          allowCancelation: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Indicates whether cancelation is allowed.'),
                            ),
                          ),
                          allowChangeSeller: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Indicates whether seller changing is allowed.'),
                            ),
                          ),
                          allowEdition: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Indicates whether edition is allowed.'),
                            ),
                          ),
                          checkedInPickupPointId: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('Checked in pickuppoint.'),
                            ),
                          ),
                          clientProfileData: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  corporateDocument: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Corporate document, if the customer is a legal entity.',
                                    ),
                                  ),
                                  corporateName: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Company name, if the customer is a legal entity.',
                                    ),
                                  ),
                                  corporatePhone: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Corporate phone number, if the customer is a legal entity.',
                                    ),
                                  ),
                                  customerClass: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Customer class.'),
                                  ),
                                  document: v.pipe(
                                    v.string(),
                                    v.description('Document informed by the customer.'),
                                  ),
                                  documentType: v.pipe(
                                    v.string(),
                                    v.description('Type of the document informed by the customer.'),
                                  ),
                                  email: v.pipe(v.string(), v.description('Email address.')),
                                  firstName: v.pipe(v.string(), v.description('First name.')),
                                  isCorporate: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Indicates whether the customer is a legal entity.',
                                    ),
                                  ),
                                  lastName: v.pipe(v.string(), v.description('Last name.')),
                                  phone: v.pipe(v.string(), v.description('Phone number.')),
                                  profileCompleteOnLoading: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Indicates whether profile is complete on loading.',
                                    ),
                                  ),
                                  profileErrorOnLoading: v.pipe(
                                    v.nullable(v.boolean()),
                                    v.description(
                                      'Indicates whether profile presents error on loading.',
                                    ),
                                  ),
                                  stateInscription: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'State inscription, if the customer is a legal entity.',
                                    ),
                                  ),
                                  tradeName: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Trade name, if the customer is a legal entity.'),
                                  ),
                                }),
                              ),
                              v.description("Customer's profile information."),
                            ),
                          ),
                          creationDate: v.optional(
                            v.pipe(v.string(), v.description('Creation date.')),
                          ),
                          followUpEmail: v.optional(
                            v.pipe(v.string(), v.description('Follow up email address.')),
                          ),
                          hostName: v.optional(v.pipe(v.string(), v.description('Host name.'))),
                          isCheckedIn: v.pipe(
                            v.optional(v.boolean(), false),
                            v.description('Indicates whether order is checked in.'),
                          ),
                          isCompleted: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Indicates whether order is completed.'),
                            ),
                          ),
                          isUserDataVisible: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Indicates whether user data is visible.'),
                            ),
                          ),
                          itemMetadata: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  items: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          detailUrl: v.pipe(
                                            v.string(),
                                            v.description('Detail URL.'),
                                          ),
                                          ean: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('European Article Number.'),
                                          ),
                                          id: v.pipe(v.string(), v.description('Item ID.')),
                                          imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                                          name: v.pipe(v.string(), v.description('Product name.')),
                                          productId: v.pipe(
                                            v.string(),
                                            v.description('Product ID.'),
                                          ),
                                          refId: v.pipe(v.string(), v.description('Ref ID.')),
                                          seller: v.pipe(v.string(), v.description('Seller.')),
                                          skuName: v.pipe(v.string(), v.description('SKU name.')),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'List of objects containing metadata on each item in the order.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Item metadata.'),
                            ),
                          ),
                          items: v.optional(
                            v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    additionalInfo: v.pipe(
                                      v.partial(
                                        v.object({
                                          brandId: v.pipe(v.string(), v.description('Brand ID.')),
                                          brandName: v.pipe(
                                            v.string(),
                                            v.description('Brand name.'),
                                          ),
                                          dimension: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Dimension.'),
                                          ),
                                          offeringInfo: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Offering information.'),
                                          ),
                                          offeringType: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Offering type.'),
                                          ),
                                          offeringTypeId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Offering type ID.'),
                                          ),
                                        }),
                                      ),
                                      v.description('Additional information.'),
                                    ),
                                    attachments: v.pipe(
                                      v.array(v.string()),
                                      v.description('Array containing information on attachments.'),
                                    ),
                                    availability: v.pipe(v.string(), v.description('Availability')),
                                    bundleItems: v.pipe(
                                      v.array(
                                        v.partial(
                                          v.object({
                                            id: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Service identifier.'),
                                            ),
                                            name: v.pipe(
                                              v.string(),
                                              v.description('Service name.'),
                                            ),
                                            price: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Service price in cents.'),
                                            ),
                                            type: v.pipe(
                                              v.string(),
                                              v.description('Service type.'),
                                            ),
                                          }),
                                        ),
                                      ),
                                      v.description(
                                        'Information on services sold along with the SKU. Example: a gift package.',
                                      ),
                                    ),
                                    detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                                    ean: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('European Article Number.'),
                                    ),
                                    id: v.pipe(v.string(), v.description('ID of the item.')),
                                    imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                                    isGift: v.pipe(
                                      v.boolean(),
                                      v.description('Indicates whether item is a gift.'),
                                    ),
                                    listPrice: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('List price in cents.'),
                                    ),
                                    manualPrice: v.pipe(
                                      v.nullable(v.pipe(v.number(), v.integer())),
                                      v.description('Manual price in cents.'),
                                    ),
                                    manualPriceAppliedBy: v.pipe(
                                      v.nullable(v.string()),
                                      v.description(
                                        'User that applied the manual price, if that is the case.',
                                      ),
                                    ),
                                    manufacturerCode: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Manufacturer code.'),
                                    ),
                                    measurementUnit: v.pipe(
                                      v.string(),
                                      v.description('Measurement unit'),
                                    ),
                                    modalType: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Modal type.'),
                                    ),
                                    name: v.pipe(v.string(), v.description('Product name.')),
                                    parentAssemblyBinding: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Parent assembly binding.'),
                                    ),
                                    parentItemIndex: v.pipe(
                                      v.nullable(v.pipe(v.number(), v.integer())),
                                      v.description('Parent item index.'),
                                    ),
                                    preSaleDate: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Presale date.'),
                                    ),
                                    price: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Price in cents.'),
                                    ),
                                    priceDefinition: v.pipe(
                                      v.partial(
                                        v.object({
                                          calculatedSellingPrice: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              "Item's calculated unitary selling price in cents.",
                                            ),
                                          ),
                                          sellingPrices: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  quantity: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Rounding quantity, meaning how many items are rounded to this value.',
                                                    ),
                                                  ),
                                                  value: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Value in cents for that specific rounding.',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description(
                                              'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                                            ),
                                          ),
                                          total: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Total value for all units of the item in cents.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Price information for all units of a specific item.',
                                      ),
                                    ),
                                    priceTags: v.pipe(
                                      v.array(
                                        v.partial(
                                          v.object({
                                            identifier: v.pipe(
                                              v.string(),
                                              v.description('Price tag identifier.'),
                                            ),
                                            isPercentual: v.pipe(
                                              v.boolean(),
                                              v.description(
                                                'Indicates whether price tag value is applied through a percentage.',
                                              ),
                                            ),
                                            name: v.pipe(
                                              v.string(),
                                              v.description('Price tag name.'),
                                            ),
                                            rawValue: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Price tag raw value.'),
                                            ),
                                            value: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description('Price tag value.'),
                                            ),
                                          }),
                                        ),
                                      ),
                                      v.description(
                                        'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                                      ),
                                    ),
                                    priceValidUntil: v.pipe(
                                      v.string(),
                                      v.description('Price expiration date and time.'),
                                    ),
                                    productCategories: v.pipe(
                                      v.partial(
                                        v.object({
                                          '{ID}': v.pipe(
                                            v.string(),
                                            v.description(
                                              'Product category corresponding to the ID in the field key.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Object, where each field is an ID from `productCategoryIds`.',
                                      ),
                                    ),
                                    productCategoryIds: v.pipe(
                                      v.string(),
                                      v.description('Product category IDs.'),
                                    ),
                                    productId: v.pipe(v.string(), v.description('Product ID.')),
                                    productRefId: v.pipe(
                                      v.string(),
                                      v.description('Product Ref ID.'),
                                    ),
                                    quantity: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Quantity.'),
                                    ),
                                    refId: v.pipe(v.string(), v.description('Ref ID.')),
                                    rewardValue: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Reward value in cents.'),
                                    ),
                                    seller: v.pipe(v.string(), v.description('Seller.')),
                                    sellerChain: v.pipe(
                                      v.array(v.pipe(v.string(), v.description('Seller.'))),
                                      v.description(
                                        'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                                      ),
                                    ),
                                    sellingPrice: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                                      ),
                                    ),
                                    skuName: v.pipe(v.string(), v.description('SKU name.')),
                                    tax: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Tax value in cents.'),
                                    ),
                                    uniqueId: v.pipe(v.string(), v.description('Unique ID.')),
                                    unitMultiplier: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Unit multiplier'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Information on each item in the order.'),
                            ),
                          ),
                          lastChange: v.optional(v.pipe(v.string(), v.description('Last change.'))),
                          merchantName: v.optional(
                            v.pipe(v.nullable(v.string()), v.description('Merchant name.')),
                          ),
                          orderFormCreationDate: v.optional(
                            v.pipe(v.string(), v.description('`orderForm` creation date.')),
                          ),
                          orderGroup: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'Order group. Orders that involve different sellers are split into different orders of a same order group.',
                              ),
                            ),
                          ),
                          orderId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                'ID of the order in the Order Management System (OMS).',
                              ),
                            ),
                          ),
                          paymentData: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  giftCards: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          balance: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Gift card balance in cents.'),
                                          ),
                                          id: v.pipe(v.string(), v.description('Gift card ID.')),
                                          inUse: v.pipe(
                                            v.boolean(),
                                            v.description('Indicates whether gift card is in use.'),
                                          ),
                                          isSpecialCard: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indicates whether gift card is special.',
                                            ),
                                          ),
                                          name: v.pipe(
                                            v.string(),
                                            v.description('Gift card name.'),
                                          ),
                                          redemptionCode: v.pipe(
                                            v.string(),
                                            v.description('Gift card redemption code.'),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Gift card value in cents.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Gift card information, if it applies to the order.',
                                    ),
                                  ),
                                  transactions: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          isActive: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indicates whether transaction is active.',
                                            ),
                                          ),
                                          merchantName: v.pipe(
                                            v.string(),
                                            v.description('Merchant name.'),
                                          ),
                                          payments: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  accountId: v.pipe(
                                                    v.string(),
                                                    v.description('Account ID.'),
                                                  ),
                                                  bin: v.pipe(v.string(), v.description('Bin.')),
                                                  installments: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Number of installments.'),
                                                  ),
                                                  paymentSystem: v.pipe(
                                                    v.string(),
                                                    v.description('Payment system.'),
                                                  ),
                                                  referenceValue: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                                    ),
                                                  ),
                                                  value: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Value including interest, in case it applies. Displayed in cents.',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description('Information on each payment.'),
                                          ),
                                          sharedTransaction: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indicates whather transaction is shared.',
                                            ),
                                          ),
                                          transactionId: v.pipe(
                                            v.string(),
                                            v.description('Transaction ID.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Information on each transaction pertinent to the order.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description("Information on the order's payment."),
                            ),
                          ),
                          ratesAndBenefitsData: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  rateAndBenefitsIdentifiers: v.pipe(
                                    v.array(v.string()),
                                    v.description('List with rates and benefits identifiers.'),
                                  ),
                                  teaser: v.pipe(
                                    v.array(v.string()),
                                    v.description('List with rates and benefits teasers.'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Information on rates and benefits that apply to the order.',
                              ),
                            ),
                          ),
                          roundingError: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Rounding error.'),
                            ),
                          ),
                          salesAssociateId: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Sales Associate (Seller) identification code.'),
                            ),
                          ),
                          salesChannel: v.optional(
                            v.pipe(v.string(), v.description('Sales channel.')),
                          ),
                          sellerOrderId: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('ID of the order in the seller.'),
                            ),
                          ),
                          sellers: v.optional(
                            v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Seller ID.')),
                                    logo: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Seller logo.'),
                                    ),
                                    name: v.pipe(v.string(), v.description('Seller name.')),
                                  }),
                                ),
                              ),
                              v.description('Information on each seller.'),
                            ),
                          ),
                          shippingData: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  address: v.pipe(
                                    v.partial(
                                      v.object({
                                        addressId: v.pipe(v.string(), v.description('Address ID.')),
                                        addressType: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Type of address. For example, `Residential` or `Pickup`.',
                                          ),
                                        ),
                                        city: v.pipe(
                                          v.string(),
                                          v.description('City of the shipping address.'),
                                        ),
                                        complement: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'Complement to the shipping address, in case it applies.',
                                          ),
                                        ),
                                        country: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Three letter ISO code of the country of the shipping address.',
                                          ),
                                        ),
                                        geoCoordinates: v.pipe(
                                          v.array(v.number()),
                                          v.description(
                                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                          ),
                                        ),
                                        isDisposable: v.pipe(
                                          v.boolean(),
                                          v.description('Indicates whether address is disposable.'),
                                        ),
                                        neighborhood: v.pipe(
                                          v.string(),
                                          v.description('Neighborhood of the shipping address.'),
                                        ),
                                        number: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Number of the building, house or apartment in the shipping address.',
                                          ),
                                        ),
                                        postalCode: v.pipe(
                                          v.string(),
                                          v.description('Postal code.'),
                                        ),
                                        receiverName: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Name of the person who is going to receive the order.',
                                          ),
                                        ),
                                        reference: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                          ),
                                        ),
                                        state: v.pipe(
                                          v.string(),
                                          v.description('State of the shipping address.'),
                                        ),
                                        street: v.pipe(
                                          v.string(),
                                          v.description('Street of the shipping address.'),
                                        ),
                                      }),
                                    ),
                                    v.description('Address information.'),
                                  ),
                                  availableAddresses: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          addressId: v.pipe(
                                            v.string(),
                                            v.description('Address ID.'),
                                          ),
                                          addressType: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Type of address. For example, `Residential` or `Pickup`.',
                                            ),
                                          ),
                                          city: v.pipe(
                                            v.string(),
                                            v.description('City of the shipping address.'),
                                          ),
                                          complement: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Complement to the shipping address, in case it applies.',
                                            ),
                                          ),
                                          country: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Three letter ISO code of the country of the shipping address.',
                                            ),
                                          ),
                                          geoCoordinates: v.pipe(
                                            v.array(v.number()),
                                            v.description(
                                              'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                            ),
                                          ),
                                          isDisposable: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indicates whether address is disposable.',
                                            ),
                                          ),
                                          neighborhood: v.pipe(
                                            v.string(),
                                            v.description('Neighborhood of the shipping address.'),
                                          ),
                                          number: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Number of the building, house or apartment in the shipping address.',
                                            ),
                                          ),
                                          postalCode: v.pipe(
                                            v.string(),
                                            v.description('Postal code.'),
                                          ),
                                          receiverName: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Name of the person who is going to receive the order.',
                                            ),
                                          ),
                                          reference: v.pipe(
                                            v.nullable(v.string()),
                                            v.description(
                                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                                            ),
                                          ),
                                          state: v.pipe(
                                            v.string(),
                                            v.description('State of the shipping address.'),
                                          ),
                                          street: v.pipe(
                                            v.string(),
                                            v.description('Street of the shipping address.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Array with information on the available addresses for the order.',
                                    ),
                                  ),
                                  logisticsInfo: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          addressId: v.pipe(
                                            v.string(),
                                            v.description('Address ID.'),
                                          ),
                                          deliveryChannels: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  id: v.pipe(
                                                    v.string(),
                                                    v.description('Delivery channel ID.'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description('List of available delivery channels.'),
                                          ),
                                          itemId: v.pipe(v.string(), v.description('Item ID.')),
                                          itemIndex: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Index corresponding to the position of the object in the `items` array.',
                                            ),
                                          ),
                                          selectedDeliveryChannel: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Delivery channel selected by the customer.',
                                            ),
                                          ),
                                          selectedSla: v.pipe(
                                            v.string(),
                                            v.description('SLA selected by the customer.'),
                                          ),
                                          shipsTo: v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.string(),
                                                v.description('Three letter country code.'),
                                              ),
                                            ),
                                            v.description(
                                              'List of countries that the item may be shipped to.',
                                            ),
                                          ),
                                          slas: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  deliveryChannel: v.pipe(
                                                    v.string(),
                                                    v.description('Delivery channel.'),
                                                  ),
                                                  deliveryIds: v.pipe(
                                                    v.array(
                                                      v.partial(
                                                        v.object({
                                                          courierId: v.pipe(
                                                            v.string(),
                                                            v.description('Courier ID.'),
                                                          ),
                                                          courierName: v.pipe(
                                                            v.string(),
                                                            v.description('Courier name.'),
                                                          ),
                                                          dockId: v.pipe(
                                                            v.string(),
                                                            v.description('Warehouse ID.'),
                                                          ),
                                                          quantity: v.pipe(
                                                            v.pipe(v.number(), v.integer()),
                                                            v.description('Quantity.'),
                                                          ),
                                                          warehouseId: v.pipe(
                                                            v.string(),
                                                            v.description('Warehouse ID.'),
                                                          ),
                                                        }),
                                                      ),
                                                    ),
                                                    v.description(
                                                      'Information on each delivery ID.',
                                                    ),
                                                  ),
                                                  id: v.pipe(v.string(), v.description('SLA ID.')),
                                                  listPrice: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('List price in cents.'),
                                                  ),
                                                  lockTTL: v.pipe(
                                                    v.string(),
                                                    v.description('Estimate date of delivery.'),
                                                  ),
                                                  name: v.pipe(
                                                    v.string(),
                                                    v.description('SLA name.'),
                                                  ),
                                                  pickupDistance: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Pickup point distance.'),
                                                  ),
                                                  pickupPointId: v.pipe(
                                                    v.nullable(v.string()),
                                                    v.description('Pickup point ID.'),
                                                  ),
                                                  pickupStoreInfo: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        additionalInfo: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description('Additional information.'),
                                                        ),
                                                        address: v.pipe(
                                                          v.nullable(
                                                            v.partial(
                                                              v.object({
                                                                addressType: v.pipe(
                                                                  v.string(),
                                                                  v.description(
                                                                    'Type of address. For example, `Residential` or `Pickup`.',
                                                                  ),
                                                                ),
                                                                city: v.pipe(
                                                                  v.string(),
                                                                  v.description(
                                                                    'City of the shipping address.',
                                                                  ),
                                                                ),
                                                                complement: v.pipe(
                                                                  v.nullable(v.string()),
                                                                  v.description(
                                                                    'Complement to the shipping address, in case it applies.',
                                                                  ),
                                                                ),
                                                                country: v.pipe(
                                                                  v.string(),
                                                                  v.description(
                                                                    'Three letter ISO code of the country of the shipping address.',
                                                                  ),
                                                                ),
                                                                geoCoordinates: v.pipe(
                                                                  v.array(v.number()),
                                                                  v.description(
                                                                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                                                  ),
                                                                ),
                                                                neighborhood: v.pipe(
                                                                  v.string(),
                                                                  v.description(
                                                                    'Neighborhood of the shipping address.',
                                                                  ),
                                                                ),
                                                                number: v.pipe(
                                                                  v.string(),
                                                                  v.description(
                                                                    'Number of the building, house or apartment in the shipping address.',
                                                                  ),
                                                                ),
                                                                postalCode: v.pipe(
                                                                  v.string(),
                                                                  v.description('Postal code.'),
                                                                ),
                                                                reference: v.pipe(
                                                                  v.nullable(v.string()),
                                                                  v.description(
                                                                    'Complement that might help locate the shipping address more precisely in case of delivery.',
                                                                  ),
                                                                ),
                                                                state: v.pipe(
                                                                  v.string(),
                                                                  v.description(
                                                                    'State of the shipping address.',
                                                                  ),
                                                                ),
                                                                street: v.pipe(
                                                                  v.string(),
                                                                  v.description(
                                                                    'Street of the shipping address.',
                                                                  ),
                                                                ),
                                                              }),
                                                            ),
                                                          ),
                                                          v.description('Address information.'),
                                                        ),
                                                        dockId: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description('Corresponding dock ID.'),
                                                        ),
                                                        friendlyName: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description('Friendly name.'),
                                                        ),
                                                        isPickupStore: v.pipe(
                                                          v.boolean(),
                                                          v.description(
                                                            'Indicates whether it is the pickup store.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'Information on the pickup store.',
                                                    ),
                                                  ),
                                                  polygonName: v.pipe(
                                                    v.nullable(v.string()),
                                                    v.description('Polygon name.'),
                                                  ),
                                                  price: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Price in cents.'),
                                                  ),
                                                  shippingEstimate: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                                                    ),
                                                  ),
                                                  shippingEstimateDate: v.pipe(
                                                    v.nullable(v.string()),
                                                    v.description('Shipping estimate date.'),
                                                  ),
                                                  tax: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description('Tax in cents.'),
                                                  ),
                                                  transitTime: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'Transit time. For instance, "three business days" is represented `3bd`.',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.description('Information on available SLAs.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
                                    ),
                                  ),
                                  selectedAddresses: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          addressId: v.pipe(
                                            v.string(),
                                            v.description('Address ID.'),
                                          ),
                                          addressType: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Type of address. For example, `Residential` or `Pickup`.',
                                            ),
                                          ),
                                          city: v.pipe(
                                            v.string(),
                                            v.description('City of the shipping address.'),
                                          ),
                                          complement: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Complement to the shipping address, in case it applies.',
                                            ),
                                          ),
                                          country: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Three letter ISO code of the country of the shipping address.',
                                            ),
                                          ),
                                          geoCoordinates: v.pipe(
                                            v.array(v.number()),
                                            v.description(
                                              'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                            ),
                                          ),
                                          isDisposable: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indicates whether address is disposable.',
                                            ),
                                          ),
                                          neighborhood: v.pipe(
                                            v.string(),
                                            v.description('Neighborhood of the shipping address.'),
                                          ),
                                          number: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Number of the building, house or apartment in the shipping address.',
                                            ),
                                          ),
                                          postalCode: v.pipe(
                                            v.string(),
                                            v.description('Postal code.'),
                                          ),
                                          receiverName: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Name of the person who is going to receive the order.',
                                            ),
                                          ),
                                          reference: v.pipe(
                                            v.nullable(v.string()),
                                            v.description(
                                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                                            ),
                                          ),
                                          state: v.pipe(
                                            v.string(),
                                            v.description('State of the shipping address.'),
                                          ),
                                          street: v.pipe(
                                            v.string(),
                                            v.description('Street of the shipping address.'),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Array with information on the selected addresses for the order.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Shipping information pertinent to the order.'),
                            ),
                          ),
                          state: v.optional(
                            v.pipe(v.nullable(v.string()), v.description('State.')),
                          ),
                          storeId: v.optional(
                            v.pipe(v.nullable(v.string()), v.description('Store ID.')),
                          ),
                          timeZoneCreationDate: v.optional(
                            v.pipe(v.string(), v.description('Time zone creation date.')),
                          ),
                          timeZoneLastChange: v.optional(
                            v.pipe(v.string(), v.description('Time zone last change.')),
                          ),
                          totals: v.optional(
                            v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Total ID.')),
                                    name: v.pipe(v.string(), v.description('Total name.')),
                                    value: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Total value.'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Information on order totals.'),
                            ),
                          ),
                          userType: v.optional(v.pipe(v.string(), v.description('User type.'))),
                          value: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Value of the order.'),
                            ),
                          ),
                        }),
                      ),
                      v.description('Information on each of the orders created.'),
                    ),
                    transactionData: v.pipe(
                      v.partial(
                        v.object({
                          gatewayCallbackTemplatePath: v.pipe(
                            v.string(),
                            v.description(
                              'Template of the gateway callback path, which may later be used to send information about the transaction.',
                            ),
                          ),
                          merchantTransactions: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  id: v.pipe(v.string(), v.description('ID of the seller.')),
                                  merchantName: v.pipe(
                                    v.string(),
                                    v.description('Name of the merchant responsible for the sale.'),
                                  ),
                                  payments: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          accountId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Account ID.'),
                                          ),
                                          bin: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Payment bin.'),
                                          ),
                                          giftCardId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Gift card ID.'),
                                          ),
                                          giftCardProvider: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Gift card provider.'),
                                          ),
                                          giftCardRedemptionCode: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Gift card redemption code.'),
                                          ),
                                          paymentSystem: v.pipe(
                                            v.string(),
                                            v.description('Payment system.'),
                                          ),
                                          referenceValue: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Reference value over which interests may be applied.',
                                            ),
                                          ),
                                          tokenId: v.pipe(
                                            v.nullable(v.string()),
                                            v.description('Token ID.'),
                                          ),
                                          value: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Total value to be paid in this payment.',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description(
                                      'Information on each payment pertinent to the transaction.',
                                    ),
                                  ),
                                  transactionId: v.pipe(
                                    v.string(),
                                    v.description('ID of the transaction in the platform.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Information on each merchant transaction.'),
                          ),
                          receiverUri: v.pipe(v.string(), v.description('Receiver URI.')),
                        }),
                      ),
                      v.description(
                        'Information on each transaction pertinent to the order placed.',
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
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
    validator(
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
      v.object({
        countryCode: v.optional(v.string(), 'BRA'),
        postalCode: v.optional(v.string(), '1234000'),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    availableAccounts: v.pipe(
                      v.array(v.string()),
                      v.description('Available accounts.'),
                    ),
                    availableAddresses: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            addressId: v.pipe(v.string(), v.description('Address ID.')),
                            addressType: v.pipe(v.string(), v.description('Address type.')),
                            city: v.pipe(v.string(), v.description('City of the address.')),
                            complement: v.pipe(
                              v.nullable(v.string()),
                              v.description('Complement to the address.'),
                            ),
                            country: v.pipe(
                              v.string(),
                              v.description('Country of the address. ISO three-letter code.'),
                            ),
                            geoCoordinates: v.pipe(
                              v.array(v.number()),
                              v.description(
                                'Array containing two floats with geocoordinates, first longitude, then latitude.',
                              ),
                            ),
                            isDisposable: v.pipe(
                              v.boolean(),
                              v.description('Indicates whether address is disposable.'),
                            ),
                            neighborhood: v.pipe(
                              v.string(),
                              v.description('Neighborhood of the address.'),
                            ),
                            number: v.pipe(v.string(), v.description('Number of the address.')),
                            receiverName: v.pipe(
                              v.string(),
                              v.description('Name of the receiver.'),
                            ),
                            reference: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Reference that may help in the location of the address.',
                              ),
                            ),
                            state: v.pipe(v.string(), v.description('State of the address.')),
                            street: v.pipe(v.string(), v.description('Street of the address.')),
                          }),
                        ),
                      ),
                      v.description('Information on each available address.'),
                    ),
                    isComplete: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether customer profile is complete.'),
                    ),
                    profileProvider: v.pipe(v.string(), v.description('Profile provider.')),
                    userProfile: v.pipe(
                      v.object({
                        corporateDocument: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Document. Used for corporate clients.'),
                          ),
                        ),
                        corporateName: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Name of the company. Used for corporate clients.'),
                          ),
                        ),
                        corporatePhone: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Telephone number. Used for corporate clients.'),
                          ),
                        ),
                        customerClass: v.optional(
                          v.pipe(v.nullable(v.string()), v.description('Customer class.')),
                        ),
                        document: v.optional(v.pipe(v.string(), v.description('Document.'))),
                        documentType: v.optional(
                          v.pipe(v.string(), v.description('Document type.')),
                        ),
                        email: v.optional(v.pipe(v.string(), v.description('Email address.'))),
                        firstName: v.optional(v.pipe(v.string(), v.description('First name.'))),
                        isCorporate: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description('Indicates whether client is corporate.'),
                        ),
                        lastName: v.optional(v.pipe(v.string(), v.description('Last name.'))),
                        phone: v.optional(v.pipe(v.string(), v.description('Telephone number.'))),
                        profileCompleteOnLoading: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Profile complete when loading.'),
                          ),
                        ),
                        profileErrorOnLoading: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Profile error when loading.'),
                          ),
                        ),
                        stateInscription: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('State inscription. Used for corporate clients.'),
                          ),
                        ),
                        tradeName: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('Trade name. Used for corporate clients.'),
                          ),
                        ),
                      }),
                      v.description('Customer profile information.'),
                    ),
                    userProfileId: v.pipe(
                      v.string(),
                      v.description('Unique ID associated with the customer profile.'),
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
    validator('query', v.object({ email: v.optional(v.string(), 'clark.kent@examplemail.com') })),
    validator(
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
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Region ID.')),
                    sellers: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('Seller ID.')),
                            logo: v.pipe(v.nullable(v.string()), v.description('Seller logo.')),
                            name: v.pipe(v.string(), v.description('Seller name.')),
                          }),
                        ),
                      ),
                      v.description(
                        'Array with information on each seller retrieved for the given region.',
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
      v.object({
        regionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['v2.1BB18CE648B5111D0933734ED83EC783'] }),
        ),
      }),
    ),
    validator(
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
    validator(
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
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
    validator(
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', WaitingTimeSchema),
    (c) => { throw new Error('Not implemented') },
  )
