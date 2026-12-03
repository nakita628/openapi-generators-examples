import { t } from 'elysia'

export const _1CreateanewtransactionRequestSchema = t.Object(
  {
    channel: t.String(),
    referenceId: t.String(),
    salesChannel: t.String(),
    urn: t.Optional(t.String()),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      channel: '{{accountName}}',
      referenceId: '1234567',
      salesChannel: '1',
      urn: '',
      value: 100,
    },
    title: '1.CreateanewtransactionRequest',
  },
)

export const FieldsSchema = t.Object(
  {
    accountId: t.String(),
    address: t.Union([t.String(), t.Null()]),
    callbackUrl: t.String(),
    cardNumber: t.String(),
    document: t.String(),
    dueDate: t.String(),
    holderName: t.String(),
    validationCode: t.String(),
  },
  {
    example: {
      accountId: '',
      address: null,
      callbackUrl: '',
      cardNumber: '4111111111111',
      document: '8041734561',
      dueDate: '10/19',
      holderName: 'UserTest',
      validationCode: '231',
    },
    title: 'Fields',
  },
)

export const TransactionSchema = t.Object(
  { id: t.String(), merchantName: t.String() },
  { example: { id: '{{transactionId}}', merchantName: '{{accountName}}' }, title: 'Transaction' },
)

export const _2SendPaymentsPrivateRequestSchema = t.Object(
  {
    currencyCode: t.String(),
    fields: FieldsSchema,
    installments: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    installmentsInterestRate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    installmentsValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    paymentSystem: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    referenceValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    transaction: TransactionSchema,
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      currencyCode: 'BRL',
      fields: {
        accountId: '',
        address: null,
        callbackUrl: '',
        cardNumber: '4111111111111',
        document: '8041734561',
        dueDate: '10/19',
        holderName: 'UserTest',
        validationCode: '231',
      },
      installments: 1,
      installmentsInterestRate: 0,
      installmentsValue: 100,
      paymentSystem: 2,
      referenceValue: 100,
      transaction: { id: '{{transactionId}}', merchantName: '{{accountName}}' },
      value: 100,
    },
    title: '2.SendPaymentsPrivateRequest',
  },
)

export const _2SendPaymentsPublicRequestSchema = t.Object(
  {
    currencyCode: t.String(),
    fields: FieldsSchema,
    installments: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    installmentsInterestRate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    installmentsValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    paymentSystem: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    referenceValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    transaction: TransactionSchema,
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      currencyCode: 'BRL',
      fields: {
        accountId: '',
        address: null,
        callbackUrl: '',
        cardNumber: '5378244888889174',
        document: '8041734561',
        dueDate: '10/19',
        holderName: 'UserTest',
        validationCode: '231',
      },
      installments: 1,
      installmentsInterestRate: 0,
      installmentsValue: 100,
      paymentSystem: 4,
      referenceValue: 100,
      transaction: { id: '{{transactionId}}', merchantName: '{{accountName}}' },
      value: 100,
    },
    title: '2.SendPaymentsPublicRequest',
  },
)

export const Fields3Schema = t.Object(
  {
    accountId: t.String(),
    address: t.Union([t.String(), t.Null()]),
    callbackUrl: t.String(),
    firstDigits: t.String(),
    validationCode: t.String(),
  },
  {
    example: {
      accountId: '44D964F2053642E888E3B23549937F87',
      address: null,
      callbackUrl: '',
      firstDigits: '411111',
      validationCode: '231',
    },
    title: 'Fields3',
  },
)

export const _2SendPaymentsWithSavedCreditCardRequestSchema = t.Object(
  {
    currencyCode: t.String(),
    fields: Fields3Schema,
    installments: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    installmentsInterestRate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    installmentsValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    paymentSystem: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    referenceValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    transaction: TransactionSchema,
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      currencyCode: 'BRL',
      fields: {
        accountId: '44D964F2053642E888E3B23549937F87',
        address: null,
        callbackUrl: '',
        firstDigits: '411111',
        validationCode: '231',
      },
      installments: 1,
      installmentsInterestRate: 0,
      installmentsValue: 100,
      paymentSystem: 2,
      referenceValue: 100,
      transaction: { id: '{{transactionId}}', merchantName: '{{accountName}}' },
      value: 100,
    },
    title: '2.SendPaymentsWithSavedCreditCardRequest',
  },
)

export const _3SendAdditionalDataRequestSchema = t.Array(t.Unknown(), {
  example: [
    {
      name: 'cart',
      value:
        '{"items":[{"id":"122323","name":"Tenis Preto I","value":1000,"quantity":1,"shippingDiscount":0,"discount":50},{"id":"122324","name":"Tenis Nike Azul","value":1100,"quantity":1,"shippingDiscount":0,"discount":50}],"freight":200,"tax":0}',
    },
    {
      name: 'clientProfileData',
      value:
        '{"id":"profileId123","email":"teste@teste.com","firstName":"Joao","lastName":"Baptista","document":"06134240040","phone":"+551433118100","documentType":"CPF","corporateName":null,"tradeName":null,"corporateDocument":null,"stateInscription":null,"postalCode":"22011-050","address":{"receiverName":"Ellen","postalCode":"22011050","city":"RIO DE JANEIRO","state":"RJ","country":"BRA","street":"RUA  GENERAL AZEVEDO PIMENTEL","number":"12345","neighborhood":"COPACABANA","complement":"APTO 302","reference":null},"gender":null,"birthDate":null,"corporatePhone":null,"isCorporate":false}',
    },
    {
      name: 'shippingData',
      value:
        '{"receiverName":"Rodrigo Saens","postalCode":"65035430","city":"SAO LUIS","state":"MA","country":"BRA","street":"AV NEWTON  ","number":"321","neighborhood":"MONTE CATELO","complement":"APTO 102","reference":null}',
    },
  ],
  title: '3.SendAdditionalDataRequest',
})

export const _4DoauthorizationRequestSchema = t.Object(
  { prepareForRecurrency: t.Boolean(), softDescriptor: t.String(), transactionId: t.String() },
  {
    example: {
      prepareForRecurrency: false,
      softDescriptor: '{{accountName}}',
      transactionId: '{{transactionId}}',
    },
    title: '4.DoauthorizationRequest',
  },
)

export const Payment1Schema = t.Object(
  { href: t.String() },
  {
    example: {
      href: '/api/pvt/transactions/074D48049B19403A930FA848C6BE4AF9/payments/87055E7199A446519EB07F1243D5B8BE',
    },
    title: 'Payment1',
  },
)

export const ActionSchema = t.Object(
  {
    connectorResponse: t.Union([t.String(), t.Null()]),
    date: t.String(),
    payment: Payment1Schema,
    paymentId: t.String(),
    type: t.String(),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      connectorResponse: null,
      date: '2018-06-05T12:55:58.6262759Z',
      payment: {
        href: '/api/pvt/transactions/074D48049B19403A930FA848C6BE4AF9/payments/87055E7199A446519EB07F1243D5B8BE',
      },
      paymentId: '87055E7199A446519EB07F1243D5B8BE',
      type: 'auto-settlement',
      value: 4499000,
    },
    title: 'Action',
  },
)

export const AntifraudSchema = t.Object(
  {
    affiliationId: t.Union([t.String(), t.Null()]),
    implementation: t.Union([t.String(), t.Null()]),
  },
  { example: { affiliationId: null, implementation: null }, title: 'Antifraud' },
)

export const Antifraud1Schema = t.Object(
  { affiliationId: t.String() },
  { example: { affiliationId: 'f952588c-8b41-41cc-a06f-c0f48f7320ef' }, title: 'Antifraud1' },
)

export const CancellationsSchema = t.Object(
  { href: t.String() },
  {
    example: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/cancellations' },
    title: 'Cancellations',
  },
)

export const CancelthetransactionRequestSchema = t.Object(
  {
    minicart: t.Optional(
      t.Object(
        {
          freight: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          items: t.Optional(t.Array(t.Unknown())),
          tax: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
        },
        {
          description:
            'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
          default: {
            minicart: {
              freight: 200,
              items: [
                {
                  discount: 50,
                  id: '122323',
                  name: 'Tenis Preto I',
                  quantity: 1,
                  shippingDiscount: 0,
                  value: 1000,
                },
                {
                  discount: 50,
                  id: '122324',
                  name: 'Tenis Nike Azul',
                  quantity: 1,
                  shippingDiscount: 0,
                  value: 1100,
                },
              ],
              tax: 0,
            },
            value: 2300,
          },
        },
      ),
    ),
    value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Value of the purchase.',
    }),
  },
  {
    title: 'CancelthetransactionRequest',
    default: {
      minicart: {
        freight: 200,
        items: [
          {
            discount: 50,
            id: '122323',
            name: 'Tenis Preto I',
            quantity: 1,
            shippingDiscount: 0,
            value: 1000,
          },
          {
            discount: 50,
            id: '122324',
            name: 'Tenis Nike Azul',
            quantity: 1,
            shippingDiscount: 0,
            value: 1100,
          },
        ],
        tax: 0,
      },
      value: 2300,
    },
  },
)

export const ConfigurationSchema = t.Object(
  { name: t.String(), value: t.String() },
  {
    example: {
      name: 'HowTo',
      value: 'https://developercielo.github.io/Habilitacao-meios-de-pagamento/',
    },
    title: 'Configuration',
  },
)

export const ConnectorSchema = t.Object(
  { affiliationId: t.String(), implementation: t.String() },
  {
    example: {
      affiliationId: 'e046d326-5421-45ab-95ae-f13d37f260b5',
      implementation: 'Vtex.PaymentGateway.Connectors.PromissoryConnector',
    },
    title: 'Connector',
  },
)

export const ErrorSchema = t.Object(
  { code: t.String(), exception: t.Union([t.String(), t.Null()]), message: t.String() },
  {
    example: { code: '1', exception: null, message: 'Value must be greater than Zero' },
    title: 'Error',
  },
)

export const FieldSchema = t.Object(
  { name: t.String(), value: t.String() },
  { example: { name: 'owner', value: 'vtexappkey-appvtex' }, title: 'Field' },
)

export const Fields1Schema = t.Object(
  { name: t.String(), value: t.String() },
  {
    example: { name: 'affiliationId', value: 'c4016e3b-9ed9-4735-98dc-f803c93c5e5c' },
    title: 'Fields1',
  },
)

export const InsertAffiliationRequestSchema = t.Object(
  {
    configuration: t.Array(ConfigurationSchema, { description: '' }),
    implementation: t.String(),
    isConfigured: t.Boolean(),
    isdelivered: t.Boolean(),
    name: t.String(),
  },
  {
    example: {
      configuration: [
        {
          name: 'HowTo',
          value: 'https://developercielo.github.io/Habilitacao-meios-de-pagamento/',
        },
        { name: 'MerchantId', value: 'sampleData' },
        { name: 'MerchantKey', value: 'sampleData' },
        { name: 'softDescriptor', value: 'teste' },
        { name: 'bankInvoiceProvider', value: 'Disabled' },
        { name: 'bankIDebitProvider', value: 'Disabled' },
        { name: 'useEarlySecurityCapture', value: '0' },
        { name: 'isProduction', value: 'false' },
        { name: 'bankDebitProvider', value: 'Disabled' },
        { name: 'Registered', value: 'false' },
      ],
      implementation: 'Vtex.PaymentGateway.Connectors.CieloV3Connector',
      isConfigured: true,
      isdelivered: true,
      name: 'CieloV3 - Teste Ellen',
    },
    title: 'InsertAffiliationRequest',
  },
)

export const IssuerSchema = t.Object(
  { name: t.Union([t.String(), t.Null()]) },
  { example: { name: null }, title: 'Issuer' },
)

export const PaymentSystemSchema = t.Object(
  {
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    implementation: t.Union([t.String(), t.Null()]),
    name: t.String(),
  },
  { example: { id: 47, implementation: null, name: 'Cash' }, title: 'PaymentSystem' },
)

export const SalesChannelSchema = t.Object(
  { id: t.String() },
  { example: { id: ':ALL:' }, title: 'SalesChannel' },
)

export const InsertRuleRequestSchema = t.Object(
  {
    antifraud: AntifraudSchema,
    beginDate: t.Union([t.String(), t.Null()]),
    condition: t.Union([t.String(), t.Null()]),
    connector: ConnectorSchema,
    country: t.Union([t.String(), t.Null()]),
    dateIntervals: t.Union([t.String(), t.Null()]),
    enabled: t.Boolean(),
    endDate: t.Union([t.String(), t.Null()]),
    installmentOptions: t.Union([t.String(), t.Null()]),
    installmentsService: t.Union([t.String(), t.Null()]),
    isDefault: t.Boolean(),
    isSelfAuthorized: t.Union([t.String(), t.Null()]),
    issuer: IssuerSchema,
    multiMerchantList: t.Union([t.String(), t.Null()]),
    name: t.String(),
    paymentSystem: PaymentSystemSchema,
    requiresAuthentication: t.Union([t.String(), t.Null()]),
    salesChannels: t.Array(SalesChannelSchema, { description: '' }),
  },
  {
    example: {
      antifraud: { affiliationId: null, implementation: null },
      beginDate: null,
      condition: null,
      connector: {
        affiliationId: 'e046d326-5421-45ab-95ae-f13d37f260b5',
        implementation: 'Vtex.PaymentGateway.Connectors.PromissoryConnector',
      },
      country: null,
      dateIntervals: null,
      enabled: true,
      endDate: null,
      installmentOptions: null,
      installmentsService: null,
      isDefault: false,
      isSelfAuthorized: null,
      issuer: { name: null },
      multiMerchantList: null,
      name: 'Cash - Custom',
      paymentSystem: { id: 47, implementation: null, name: 'Cash' },
      requiresAuthentication: null,
      salesChannels: [{ id: ':ALL:' }],
    },
    title: 'InsertRuleRequest',
  },
)

export const OptionSchema = t.Object(
  {
    interestRate: t.Number(),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    value: t.Number(),
  },
  { example: { interestRate: 0, quantity: 1, value: 10 }, title: 'Option' },
)

export const SelfSchema = t.Object(
  { href: t.String() },
  { example: { href: '/api/pvt/payment-systems/2' }, title: 'Self' },
)

export const PaymentSchema = t.Object(
  {
    bin: t.Union([t.String(), t.Null()]),
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    isDefault: t.Boolean(),
    name: t.Union([t.String(), t.Null()]),
    self: SelfSchema,
    value: t.Number(),
  },
  {
    example: {
      bin: null,
      id: 2,
      isDefault: false,
      name: 'ERedeV2 - Nova Visa',
      self: { href: '/api/pvt/payment-systems/2' },
      value: 10,
    },
    title: 'Payment',
  },
)

export const InstallmentSchema = t.Object(
  { options: t.Array(OptionSchema, { description: '' }), payment: PaymentSchema },
  {
    example: {
      options: [{ interestRate: 0, quantity: 1, value: 10 }],
      payment: {
        bin: null,
        id: 2,
        isDefault: false,
        name: 'ERedeV2 - Nova Visa',
        self: { href: '/api/pvt/payment-systems/2' },
        value: 10,
      },
    },
    title: 'Installment',
  },
)

export const InstallmentOptionsSchema = t.Object(
  { interestRateMethod: t.Union([t.String(), t.Null()]) },
  { example: { interestRateMethod: null }, title: 'InstallmentOptions' },
)

export const InteractionsSchema = t.Object(
  { href: t.String() },
  {
    example: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/interactions' },
    title: 'Interactions',
  },
)

export const InvalidRequestValueSchema = t.Object(
  { error: ErrorSchema },
  {
    example: { error: { code: '1', exception: null, message: 'Value must be greater than Zero' } },
    title: 'InvalidRequestValue',
  },
)

export const PaymentDetailsResponseSchema = t.Object(
  {
    ConnectorResponses: t.Union([t.String(), t.Null()]),
    ShowConnectorResponses: t.Boolean(),
    allowInstallments: t.Boolean(),
    allowIssuer: t.Boolean(),
    allowNotification: t.Boolean(),
    connector: t.String(),
    connectorResponse: t.Union([t.String(), t.Null()]),
    currencyCode: t.Union([t.String(), t.Null()]),
    description: t.Union([t.String(), t.Null()]),
    fields: t.Array(Fields1Schema, { description: '' }),
    group: t.String(),
    id: t.String(),
    installments: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    installmentsInterestRate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    installmentsValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    isAvailable: t.Boolean(),
    isCustom: t.Boolean(),
    merchantName: t.Union([t.String(), t.Null()]),
    paymentSystem: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    paymentSystemName: t.String(),
    provider: t.Union([t.String(), t.Null()]),
    referenceValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    returnCode: t.Union([t.String(), t.Null()]),
    returnMessage: t.Union([t.String(), t.Null()]),
    self: SelfSchema,
    sheets: t.Union([t.String(), t.Null()]),
    status: t.String(),
    tid: t.Union([t.String(), t.Null()]),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      ConnectorResponses: null,
      ShowConnectorResponses: false,
      allowInstallments: true,
      allowIssuer: true,
      allowNotification: false,
      connector: 'E-Rede V2',
      connectorResponse: null,
      currencyCode: null,
      description: null,
      fields: [
        { name: 'affiliationId', value: 'c4016e3b-9ed9-4735-98dc-f803c93c5e5c' },
        { name: 'callbackUrl', value: '1' },
        { name: 'baseUrl', value: 'https://gatewayqa.vtexpayments.com.br:443' },
        { name: 'cardHolder', value: 'UserTest' },
        { name: 'firstDigits', value: '444433' },
        { name: 'lastDigits', value: '1111' },
        { name: 'expiryMonth', value: '10' },
        { name: 'expiryYear', value: '2019' },
        { name: 'accountId', value: 'A14180691F1D4CC9941202E10C6B1A33' },
        { name: 'connector', value: 'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector' },
      ],
      group: 'creditCard',
      id: '712B47E0AB4F4E63BB5FC1DB445AC0B9',
      installments: 1,
      installmentsInterestRate: 0,
      installmentsValue: 100,
      isAvailable: true,
      isCustom: false,
      merchantName: null,
      paymentSystem: 2,
      paymentSystemName: 'Visa',
      provider: null,
      referenceValue: 100,
      returnCode: null,
      returnMessage: null,
      self: {
        href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/payments/712B47E0AB4F4E63BB5FC1DB445AC0B9',
      },
      sheets: null,
      status: 'Received',
      tid: null,
      value: 100,
    },
    title: 'PaymentDetailsResponse',
  },
)

export const RuleSchema = t.Object(
  {
    antifraudImplementation: t.Union([t.String(), t.Null()]),
    connectorImplementation: t.String(),
    id: t.String(),
  },
  {
    example: {
      antifraudImplementation: null,
      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PayPalPlusConnector',
      id: '2d062b92-f247-4935-a237-8e309e2b4422',
    },
    title: 'Rule',
  },
)

export const ValidatorSchema = t.Object(
  {
    cardCodeMask: t.Union([t.String(), t.Null()]),
    cardCodeRegex: t.Union([t.String(), t.Null()]),
    mask: t.Union([t.String(), t.Null()]),
    regex: t.Union([t.String(), t.Null()]),
    useBillingAddress: t.Boolean(),
    useCardHolderName: t.Boolean(),
    useCvv: t.Boolean(),
    useExpirationDate: t.Boolean(),
    validCardLengths: t.Union([t.String(), t.Null()]),
    weights: t.Union([
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: '',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
      cardCodeMask: null,
      cardCodeRegex: null,
      mask: null,
      regex: null,
      useBillingAddress: false,
      useCardHolderName: false,
      useCvv: false,
      useExpirationDate: false,
      validCardLengths: null,
      weights: null,
    },
    title: 'Validator',
  },
)

export const PaymentSystemsResponseSchema = t.Object(
  {
    affiliationId: t.Union([t.String(), t.Null()]),
    allowCommercialCondition: t.Boolean(),
    allowCommercialPolicy: t.Boolean(),
    allowCountry: t.Boolean(),
    allowInstallments: t.Boolean(),
    allowIssuer: t.Boolean(),
    allowMultiple: t.Boolean(),
    allowNotification: t.Boolean(),
    allowPeriod: t.Boolean(),
    antifraudConnectorImplementation: t.Union([t.String(), t.Null()]),
    connectorId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    connectorImplementation: t.String(),
    description: t.Union([t.String(), t.Null()]),
    dueDate: t.String(),
    fields: t.Union([t.String(), t.Null()]),
    groupName: t.String(),
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    implementation: t.String(),
    isAvailable: t.Boolean(),
    isCustom: t.Boolean(),
    isSelfAuthorized: t.Boolean(),
    name: t.String(),
    requiresDocument: t.Boolean(),
    requiresPhone: t.Boolean(),
    rules: t.Array(RuleSchema, { description: '' }),
    validator: ValidatorSchema,
  },
  {
    example: {
      affiliationId: null,
      allowCommercialCondition: false,
      allowCommercialPolicy: true,
      allowCountry: false,
      allowInstallments: false,
      allowIssuer: false,
      allowMultiple: true,
      allowNotification: false,
      allowPeriod: true,
      antifraudConnectorImplementation: null,
      connectorId: 0,
      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PayPalPlusConnector',
      description: null,
      dueDate: '2016-04-16T14:52:03.7360354Z',
      fields: null,
      groupName: 'PayPalPlus',
      id: 49,
      implementation: 'Vtex.PaymentGateway.PayPalPlus.PayPalPlusPayment',
      isAvailable: true,
      isCustom: false,
      isSelfAuthorized: false,
      name: 'PayPalPlus',
      requiresDocument: false,
      requiresPhone: false,
      rules: [
        {
          antifraudImplementation: null,
          connectorImplementation: 'Vtex.PaymentGateway.Connectors.PayPalPlusConnector',
          id: '2d062b92-f247-4935-a237-8e309e2b4422',
        },
      ],
      validator: {
        cardCodeMask: null,
        cardCodeRegex: null,
        mask: null,
        regex: null,
        useBillingAddress: false,
        useCardHolderName: false,
        useCvv: false,
        useExpirationDate: false,
        validCardLengths: null,
        weights: null,
      },
    },
    title: 'PaymentSystemsResponse',
  },
)

export const PaymentsSchema = t.Object(
  { href: t.String() },
  {
    example: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/payments' },
    title: 'Payments',
  },
)

export const PaymentsByTransactionResponseSchema = t.Object(
  {
    ConnectorResponses: t.Union([t.String(), t.Null()]),
    ShowConnectorResponses: t.Boolean(),
    allowInstallments: t.Boolean(),
    allowIssuer: t.Boolean(),
    allowNotification: t.Boolean(),
    connector: t.String(),
    connectorResponse: t.Union([t.String(), t.Null()]),
    currencyCode: t.Union([t.String(), t.Null()]),
    description: t.Union([t.String(), t.Null()]),
    fields: t.Array(Fields1Schema, { description: '' }),
    group: t.String(),
    id: t.String(),
    installments: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    installmentsInterestRate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    installmentsValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    isAvailable: t.Boolean(),
    isCustom: t.Boolean(),
    merchantName: t.Union([t.String(), t.Null()]),
    paymentSystem: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    paymentSystemName: t.String(),
    provider: t.Union([t.String(), t.Null()]),
    referenceValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    returnCode: t.Union([t.String(), t.Null()]),
    returnMessage: t.Union([t.String(), t.Null()]),
    self: SelfSchema,
    sheets: t.Union([t.String(), t.Null()]),
    status: t.String(),
    tid: t.Union([t.String(), t.Null()]),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      ConnectorResponses: null,
      ShowConnectorResponses: false,
      allowInstallments: true,
      allowIssuer: true,
      allowNotification: false,
      connector: 'E-Rede V2',
      connectorResponse: null,
      currencyCode: null,
      description: null,
      fields: [
        { name: 'affiliationId', value: 'c4016e3b-9ed9-4735-98dc-f803c93c5e5c' },
        { name: 'callbackUrl', value: '1' },
        { name: 'baseUrl', value: 'https://gatewayqa.vtexpayments.com.br:443' },
        { name: 'cardHolder', value: 'UserTest' },
        { name: 'firstDigits', value: '444433' },
        { name: 'lastDigits', value: '1111' },
        { name: 'expiryMonth', value: '10' },
        { name: 'expiryYear', value: '2019' },
        { name: 'accountId', value: 'A14180691F1D4CC9941202E10C6B1A33' },
        { name: 'connector', value: 'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector' },
      ],
      group: 'creditCard',
      id: '712B47E0AB4F4E63BB5FC1DB445AC0B9',
      installments: 1,
      installmentsInterestRate: 0,
      installmentsValue: 100,
      isAvailable: true,
      isCustom: false,
      merchantName: null,
      paymentSystem: 2,
      paymentSystemName: 'Visa',
      provider: null,
      referenceValue: 100,
      returnCode: null,
      returnMessage: null,
      self: {
        href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/payments/712B47E0AB4F4E63BB5FC1DB445AC0B9',
      },
      sheets: null,
      status: 'Received',
      tid: null,
      value: 100,
    },
    title: 'PaymentsByTransactionResponse',
  },
)

export const ReceivePaymentsResponseSchema = t.Object(
  {
    ConnectorResponses: t.Union([t.String(), t.Null()]),
    ShowConnectorResponses: t.Boolean(),
    allowInstallments: t.Boolean(),
    allowIssuer: t.Boolean(),
    allowNotification: t.Boolean(),
    connector: t.String(),
    connectorResponse: t.Union([t.String(), t.Null()]),
    currencyCode: t.Union([t.String(), t.Null()]),
    description: t.Union([t.String(), t.Null()]),
    fields: t.Array(Fields1Schema, { description: '' }),
    group: t.String(),
    id: t.String(),
    installments: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    installmentsInterestRate: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    installmentsValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    isAvailable: t.Boolean(),
    isCustom: t.Boolean(),
    merchantName: t.Union([t.String(), t.Null()]),
    paymentSystem: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    paymentSystemName: t.String(),
    provider: t.Union([t.String(), t.Null()]),
    referenceValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    returnCode: t.Union([t.String(), t.Null()]),
    returnMessage: t.Union([t.String(), t.Null()]),
    self: SelfSchema,
    sheets: t.Union([t.String(), t.Null()]),
    status: t.String(),
    tid: t.Union([t.String(), t.Null()]),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      ConnectorResponses: null,
      ShowConnectorResponses: false,
      allowInstallments: true,
      allowIssuer: true,
      allowNotification: false,
      connector: 'E-Rede V2',
      connectorResponse: null,
      currencyCode: null,
      description: null,
      fields: [
        { name: 'affiliationId', value: 'c4016e3b-9ed9-4735-98dc-f803c93c5e5c' },
        { name: 'callbackUrl', value: '1' },
        { name: 'baseUrl', value: 'https://gatewayqa.vtexpayments.com.br:443' },
        { name: 'cardHolder', value: 'UserTest' },
        { name: 'firstDigits', value: '444433' },
        { name: 'lastDigits', value: '1111' },
        { name: 'expiryMonth', value: '10' },
        { name: 'expiryYear', value: '2019' },
        { name: 'accountId', value: 'A14180691F1D4CC9941202E10C6B1A33' },
        { name: 'connector', value: 'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector' },
      ],
      group: 'creditCard',
      id: '34C219BBF1504A19B0608FB498A48B0B',
      installments: 1,
      installmentsInterestRate: 0,
      installmentsValue: 100,
      isAvailable: true,
      isCustom: false,
      merchantName: null,
      paymentSystem: 2,
      paymentSystemName: 'Visa',
      provider: null,
      referenceValue: 100,
      returnCode: null,
      returnMessage: null,
      self: {
        href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/payments/34C219BBF1504A19B0608FB498A48B0B',
      },
      sheets: null,
      status: 'Received',
      tid: null,
      value: 100,
    },
    title: 'ReceivePaymentsResponse',
  },
)

export const RefundsSchema = t.Object(
  { href: t.String() },
  {
    example: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/refunds' },
    title: 'Refunds',
  },
)

export const RefundthetransactionRequestSchema = t.Object(
  {
    minicart: t.Optional(
      t.Object(
        {
          freight: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          items: t.Optional(t.Array(t.Unknown())),
          tax: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
        },
        {
          description:
            'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
          default: {
            minicart: {
              freight: 200,
              items: [
                {
                  discount: 50,
                  id: '122323',
                  name: 'Tenis Preto I',
                  quantity: 1,
                  shippingDiscount: 0,
                  value: 1000,
                },
                {
                  discount: 50,
                  id: '122324',
                  name: 'Tenis Nike Azul',
                  quantity: 1,
                  shippingDiscount: 0,
                  value: 1100,
                },
              ],
              tax: 0,
            },
            value: 2300,
          },
        },
      ),
    ),
    value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Value of the purchase.',
    }),
  },
  {
    title: 'RefundthetransactionRequest',
    default: {
      minicart: {
        freight: 200,
        items: [
          {
            discount: 50,
            id: '122323',
            name: 'Tenis Preto I',
            quantity: 1,
            shippingDiscount: 0,
            value: 1000,
          },
          {
            discount: 50,
            id: '122324',
            name: 'Tenis Nike Azul',
            quantity: 1,
            shippingDiscount: 0,
            value: 1100,
          },
        ],
        tax: 0,
      },
      value: 2300,
    },
  },
)

export const RequestSchema = t.Object(
  {
    date: t.String(),
    id: t.String(),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      date: '2018-06-05T13:08:22',
      id: 'AFB933448FFD4867BF82BCC7026A082C',
      value: 4499000,
    },
    title: 'Request',
  },
)

export const RuleByIdRequestSchema = t.Object(
  {
    antifraud: Antifraud1Schema,
    beginDate: t.String(),
    condition: t.Union([t.String(), t.Null()]),
    connector: ConnectorSchema,
    country: t.Union([t.String(), t.Null()]),
    dateIntervals: t.Union([t.String(), t.Null()]),
    enabled: t.Boolean(),
    endDate: t.String(),
    id: t.String(),
    installmentOptions: InstallmentOptionsSchema,
    isDefault: t.Union([t.String(), t.Null()]),
    isSelfAuthorized: t.Union([t.String(), t.Null()]),
    issuer: IssuerSchema,
    multiMerchantList: t.Union([t.String(), t.Null()]),
    name: t.String(),
    paymentSystem: PaymentSystemSchema,
    salesChannels: t.Array(SalesChannelSchema, { description: '' }),
  },
  {
    example: {
      antifraud: { affiliationId: 'f952588c-8b41-41cc-a06f-c0f48f7320ef' },
      beginDate: '0001-01-01T00:00:00',
      condition: null,
      connector: {
        affiliationId: 'd0d7097e-0959-43dc-b335-852eda7b2992',
        implementation: 'Vtex.PaymentGateway.Connectors.MundipaggConnector',
      },
      country: null,
      dateIntervals: null,
      enabled: true,
      endDate: '9999-12-31T23:59:59.9999999',
      id: 'eff4f368-b671-443b-b5a9-82616e87ea1c',
      installmentOptions: { interestRateMethod: null },
      isDefault: null,
      isSelfAuthorized: null,
      issuer: { name: null },
      multiMerchantList: null,
      name: 'Visa gatewayqa',
      paymentSystem: { id: 2, implementation: null, name: 'Visa' },
      salesChannels: [{ id: '2' }],
    },
    title: 'RuleByIdRequest',
  },
)

export const SettleResponseSchema = t.Object(
  {
    cancelledValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    connectorRefundedValue: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    message: t.Union([t.String(), t.Null()]),
    processingDate: t.String(),
    refundedToken: t.Union([t.String(), t.Null()]),
    refundedValue: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    statusDetail: t.String(),
    token: t.String(),
  },
  {
    example: {
      cancelledValue: 0,
      connectorRefundedValue: 0,
      message: null,
      processingDate: '2017-08-16T17:40:59.3043324Z',
      refundedToken: null,
      refundedValue: 0,
      status: 13,
      statusDetail: 'Finished',
      token: '933276E993ED4452AE4CE2B9B5C6B2F4',
    },
    title: 'SettleResponse',
  },
)

export const SettlementsSchema = t.Object(
  { href: t.String() },
  {
    example: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/settlements' },
    title: 'Settlements',
  },
)

export const SettlethetransactionRequestSchema = t.Object(
  { value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }) },
  { example: { value: 100 }, title: 'SettlethetransactionRequest' },
)

export const StartTransactionResponseSchema = t.Object(
  {
    acceptHeader: t.Union([t.String(), t.Null()]),
    antifraudAffiliationId: t.Union([t.String(), t.Null()]),
    antifraudTid: t.Union([t.String(), t.Null()]),
    authorizationDate: t.Union([t.String(), t.Null()]),
    authorizationToken: t.Union([t.String(), t.Null()]),
    buyer: t.Union([t.String(), t.Null()]),
    cancelationDate: t.Union([t.String(), t.Null()]),
    cancelationToken: t.Union([t.String(), t.Null()]),
    cancellations: CancellationsSchema,
    channel: t.String(),
    commitmentDate: t.Union([t.String(), t.Null()]),
    commitmentToken: t.Union([t.String(), t.Null()]),
    fields: t.Array(FieldSchema, { description: '' }),
    id: t.String(),
    interactions: InteractionsSchema,
    ipAddress: t.Union([t.String(), t.Null()]),
    markedForRecurrence: t.Boolean(),
    owner: t.String(),
    payments: PaymentsSchema,
    receiverUri: t.String(),
    referenceKey: t.String(),
    refundingDate: t.Union([t.String(), t.Null()]),
    refundingToken: t.Union([t.String(), t.Null()]),
    refunds: RefundsSchema,
    salesChannel: t.String(),
    settlements: SettlementsSchema,
    softDescriptor: t.Union([t.String(), t.Null()]),
    startDate: t.String(),
    status: t.String(),
    timeoutStatus: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalRefunds: t.Number(),
    transactionId: t.String(),
    urn: t.Union([t.String(), t.Null()]),
    userAgent: t.Union([t.String(), t.Null()]),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      acceptHeader: null,
      antifraudAffiliationId: null,
      antifraudTid: null,
      authorizationDate: null,
      authorizationToken: null,
      buyer: null,
      cancelationDate: null,
      cancelationToken: null,
      cancellations: {
        href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/cancellations',
      },
      channel: 'gatewayqa',
      commitmentDate: null,
      commitmentToken: null,
      fields: [
        { name: 'owner', value: 'vtexappkey-appvtex' },
        { name: 'channel', value: 'gatewayqa' },
        { name: 'salesChannel', value: '1' },
      ],
      id: '85A3A4B536E64C108FB941CC3CF5A9A1',
      interactions: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/interactions' },
      ipAddress: null,
      markedForRecurrence: false,
      owner: 'vtexappkey-appvtex',
      payments: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/payments' },
      receiverUri:
        'https://gatewayqa.vtexpayments.com.br/split/85A3A4B536E64C108FB941CC3CF5A9A1/payments',
      referenceKey: '1234567',
      refundingDate: null,
      refundingToken: null,
      refunds: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/refunds' },
      salesChannel: '1',
      settlements: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/settlements' },
      softDescriptor: null,
      startDate: '2016-04-15T02:52:24.3801586Z',
      status: 'Started',
      timeoutStatus: 0,
      totalRefunds: 0,
      transactionId: '85A3A4B536E64C108FB941CC3CF5A9A1',
      urn: null,
      userAgent: null,
      value: 100,
    },
    title: 'StartTransactionResponse',
  },
)

export const TransactionDetailsResponseSchema = t.Object(
  {
    acceptHeader: t.String(),
    antifraudAffiliationId: t.Union([t.String(), t.Null()]),
    antifraudTid: t.Union([t.String(), t.Null()]),
    authorizationDate: t.Union([t.String(), t.Null()]),
    authorizationToken: t.Union([t.String(), t.Null()]),
    buyer: t.Union([t.String(), t.Null()]),
    cancelationDate: t.Union([t.String(), t.Null()]),
    cancelationToken: t.Union([t.String(), t.Null()]),
    cancellations: CancellationsSchema,
    channel: t.String(),
    commitmentDate: t.Union([t.String(), t.Null()]),
    commitmentToken: t.Union([t.String(), t.Null()]),
    fields: t.Array(Fields1Schema, { description: '' }),
    id: t.String(),
    interactions: InteractionsSchema,
    ipAddress: t.String(),
    markedForRecurrence: t.Boolean(),
    owner: t.String(),
    payments: PaymentsSchema,
    receiverUri: t.Union([t.String(), t.Null()]),
    referenceKey: t.String(),
    refundingDate: t.Union([t.String(), t.Null()]),
    refundingToken: t.Union([t.String(), t.Null()]),
    refunds: RefundsSchema,
    salesChannel: t.String(),
    settlements: SettlementsSchema,
    softDescriptor: t.Union([t.String(), t.Null()]),
    startDate: t.String(),
    status: t.String(),
    timeoutStatus: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalRefunds: t.Number(),
    transactionId: t.String(),
    urn: t.Union([t.String(), t.Null()]),
    userAgent: t.String(),
    value: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      acceptHeader: 'application/json',
      antifraudAffiliationId: null,
      antifraudTid: null,
      authorizationDate: null,
      authorizationToken: null,
      buyer: null,
      cancelationDate: null,
      cancelationToken: null,
      cancellations: {
        href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/cancellations',
      },
      channel: 'gatewayqa',
      commitmentDate: null,
      commitmentToken: null,
      fields: [
        { name: 'owner', value: 'vtexappkey-appvtex' },
        { name: 'channel', value: 'gatewayqa' },
        { name: 'salesChannel', value: '1' },
        { name: 'markedForRecurrence', value: 'true' },
        { name: 'parentMerchant', value: '648a4ce7-c16d-4fba-9854-072384636a32' },
        { name: 'orderId', value: '1234567' },
        { name: 'ip', value: '10.0.4.12' },
        {
          name: 'userAgent',
          value:
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/49.0.2623.112 Safari/537.36',
        },
        { name: 'acceptHeader', value: 'application/json' },
        {
          name: 'cart',
          value:
            '{"items":[\r\n  {\r\n          "id":"122323",\r\n          "name":"Tenis Preto I",\r\n          "value":1000,\r\n          "quantity":1,\r\n          "shippingDiscount":0,\r\n          "discount":50\r\n        },\r\n        {\r\n          "id":"122324",\r\n          "name":"Tenis Nike Azul",\r\n          "value":1100,\r\n          "quantity":1,\r\n          "shippingDiscount":0,\r\n          "discount":50\r\n        }\r\n  ],"freight":200,\r\n  "tax":0\r\n  }',
        },
        {
          name: 'clientProfileData',
          value:
            '{"email":"teste@teste.com","firstName":"Joao","lastName":"Baptista","document":"06134240040","phone":"+551433118100","corporateName":null,"tradeName":null,"corporateDocument":null,"stateInscription":null,"postalCode":"22011-050","address":{"receiverName":"Ellen","postalCode":"22011050","city":"RIO DE JANEIRO","state":"RJ","country":"BRA","street":"RUA  GENERAL AZEVEDO PIMENTEL","number":"12345","neighborhood":"COPACABANA","complement":"APTO 302","reference":null},"gender":null,"birthDate":null,"corporatePhone":null,"isCorporate":false,"documentType":null,"isFirstPurchase":false,"id":null}',
        },
        {
          name: 'shippingData',
          value:
            '{"receiverName":"Rodrigo Saens","postalCode":"65035430","city":"SAO LUIS","state":"MA","country":"BRA","street":"AV NEWTON  ","number":"321","neighborhood":"MONTE CATELO","complement":"APTO 102","reference":null}',
        },
      ],
      id: 'A3BDE325F76B4B758B398D900DF06150',
      interactions: { href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/interactions' },
      ipAddress: '10.0.4.12',
      markedForRecurrence: true,
      owner: 'vtexappkey-appvtex',
      payments: { href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/payments' },
      receiverUri: null,
      referenceKey: '1234567',
      refundingDate: null,
      refundingToken: null,
      refunds: { href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/refunds' },
      salesChannel: '1',
      settlements: { href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/settlements' },
      softDescriptor: null,
      startDate: '2016-04-15T02:36:38',
      status: 'Cancelling',
      timeoutStatus: 2,
      totalRefunds: 0,
      transactionId: 'A3BDE325F76B4B758B398D900DF06150',
      urn: null,
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/49.0.2623.112 Safari/537.36',
      value: 100,
    },
    title: 'TransactionDetailsResponse',
  },
)

export const TransactionSettlementDetailsSchema = t.Object(
  {
    actions: t.Array(ActionSchema, { description: '' }),
    requests: t.Array(RequestSchema, { description: '' }),
  },
  {
    example: {
      actions: [
        {
          connectorResponse: null,
          date: '2018-06-05T12:55:58.6262759Z',
          payment: {
            href: '/api/pvt/transactions/074D48049B19403A930FA848C6BE4AF9/payments/87055E7199A446519EB07F1243D5B8BE',
          },
          paymentId: '87055E7199A446519EB07F1243D5B8BE',
          type: 'auto-settlement',
          value: 4499000,
        },
      ],
      requests: [
        { date: '2018-06-05T13:08:22', id: 'AFB933448FFD4867BF82BCC7026A082C', value: 4499000 },
      ],
    },
    title: 'TransactionSettlementDetails',
  },
)

export const UpdateAffiliationRequestSchema = t.Object(
  {
    configuration: t.Array(ConfigurationSchema, { description: '' }),
    id: t.String(),
    implementation: t.String(),
    isConfigured: t.Boolean(),
    isdelivered: t.Boolean(),
    name: t.String(),
  },
  {
    example: {
      configuration: [
        {
          name: 'HowTo',
          value: 'https://developercielo.github.io/Habilitacao-meios-de-pagamento/',
        },
        { name: 'MerchantId', value: 'DATA TEST' },
        { name: 'MerchantKey', value: 'DATA TEST' },
        { name: 'softDescriptor', value: 'teste' },
        { name: 'bankInvoiceProvider', value: 'Disabled' },
        { name: 'bankIDebitProvider', value: 'Disabled' },
        { name: 'useEarlySecurityCapture', value: '0' },
        { name: 'isProduction', value: 'false' },
        { name: 'bankDebitProvider', value: 'Disabled' },
        { name: 'Registered', value: 'false' },
      ],
      id: '61c3b25b-554d-41a4-b989-a0ba215e4bba',
      implementation: 'Vtex.PaymentGateway.Connectors.CieloV3Connector',
      isConfigured: true,
      isdelivered: true,
      name: 'CieloV3 - Teste Ellen',
    },
    title: 'UpdateAffiliationRequest',
  },
)

export const ValidRequestSchema = t.Object(
  { installments: t.Array(InstallmentSchema, { description: '' }), value: t.Number() },
  {
    example: {
      installments: [
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 2,
            isDefault: false,
            name: 'ERedeV2 - Nova Visa',
            self: { href: '/api/pvt/payment-systems/2' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 3,
            isDefault: false,
            name: 'ERedeV2 - Nova Diners',
            self: { href: '/api/pvt/payment-systems/3' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 4,
            isDefault: false,
            name: 'ERedeV2 - Nova Mastercard',
            self: { href: '/api/pvt/payment-systems/4' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 6,
            isDefault: false,
            name: 'Boleto Bancário - WEG79AKC8R529',
            self: { href: '/api/pvt/payment-systems/6' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 7,
            isDefault: false,
            name: 'ERedeV2 - Nova Aura',
            self: { href: '/api/pvt/payment-systems/7' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 8,
            isDefault: false,
            name: 'Hipercard - CNRYOV0ANPZAOR',
            self: { href: '/api/pvt/payment-systems/8' },
            value: 10,
          },
        },
        {
          options: [
            { interestRate: 0, quantity: 1, value: 10 },
            { interestRate: 0, quantity: 2, value: 5 },
          ],
          payment: {
            bin: null,
            id: 9,
            isDefault: false,
            name: 'Elo/Mundipagg',
            self: { href: '/api/pvt/payment-systems/9' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 12,
            isDefault: false,
            name: 'PayPal - 6U0DTI3M3OKO6R',
            self: { href: '/api/pvt/payment-systems/12' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 16,
            isDefault: false,
            name: 'Vale/GiftCard',
            self: { href: '/api/pvt/payment-systems/16' },
            value: 10,
          },
        },
        {
          options: [
            { interestRate: 0, quantity: 1, value: 10 },
            { interestRate: 0, quantity: 2, value: 5 },
            { interestRate: 0, quantity: 3, value: 3.33 },
          ],
          payment: {
            bin: null,
            id: 18,
            isDefault: false,
            name: 'Mercado Pago - XBKAG5IMTJRA4I',
            self: { href: '/api/pvt/payment-systems/18' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 26,
            isDefault: false,
            name: 'PagSeguro - HRXC4VO76NU3DI',
            self: { href: '/api/pvt/payment-systems/26' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 33,
            isDefault: false,
            name: 'ERedeV2 - Nova Cabal',
            self: { href: '/api/pvt/payment-systems/33' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 38,
            isDefault: false,
            name: 'Safetypay - Q8J8XIXDSSPDS4I',
            self: { href: '/api/pvt/payment-systems/38' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 43,
            isDefault: false,
            name: 'PagosWeb - PDA8UKCUTMX6R',
            self: { href: '/api/pvt/payment-systems/43' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 49,
            isDefault: false,
            name: 'PayPalPlus - LW5HDKPMD3G14I',
            self: { href: '/api/pvt/payment-systems/49' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430004,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430004' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430014,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430014' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430201,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430201' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430202,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430202' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430203,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430203' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430208,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430208' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430210,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430210' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430220,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430220' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430222,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430222' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430230,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430230' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430231,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430231' },
            value: 10,
          },
        },
        {
          options: [{ interestRate: 0, quantity: 1, value: 10 }],
          payment: {
            bin: null,
            id: 430232,
            isDefault: false,
            name: null,
            self: { href: '/api/pvt/payment-systems/430232' },
            value: 10,
          },
        },
      ],
      value: 10,
    },
    title: 'ValidRequest',
  },
)
