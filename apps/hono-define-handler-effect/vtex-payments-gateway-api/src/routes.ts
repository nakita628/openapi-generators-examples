import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const _1CreateanewtransactionRequestSchema = Schema.Struct({
  channel: Schema.String,
  referenceId: Schema.String,
  salesChannel: Schema.String,
  urn: Schema.optionalKey(Schema.String),
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    { channel: '{{accountName}}', referenceId: '1234567', salesChannel: '1', urn: '', value: 100 },
  ],
})

export type _1CreateanewtransactionRequest = Schema.Schema.Type<
  typeof _1CreateanewtransactionRequestSchema
>

export const FieldsSchema = Schema.Struct({
  accountId: Schema.String,
  address: Schema.NullOr(Schema.String),
  callbackUrl: Schema.String,
  cardNumber: Schema.String,
  document: Schema.String,
  dueDate: Schema.String,
  holderName: Schema.String,
  validationCode: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      accountId: '',
      address: null,
      callbackUrl: '',
      cardNumber: '4111111111111',
      document: '8041734561',
      dueDate: '10/19',
      holderName: 'UserTest',
      validationCode: '231',
    },
  ],
})

export type Fields = Schema.Schema.Type<typeof FieldsSchema>

export const TransactionSchema = Schema.Struct({
  id: Schema.String,
  merchantName: Schema.String,
}).annotate({ jsonSchemaExamples: [{ id: '{{transactionId}}', merchantName: '{{accountName}}' }] })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const _2SendPaymentsPrivateRequestSchema = Schema.Struct({
  currencyCode: Schema.String,
  fields: FieldsSchema,
  installments: Schema.Number.check(Schema.isInt32()),
  installmentsInterestRate: Schema.Number.check(Schema.isInt32()),
  installmentsValue: Schema.Number.check(Schema.isInt32()),
  paymentSystem: Schema.Number.check(Schema.isInt32()),
  referenceValue: Schema.Number.check(Schema.isInt32()),
  transaction: TransactionSchema,
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type _2SendPaymentsPrivateRequest = Schema.Schema.Type<
  typeof _2SendPaymentsPrivateRequestSchema
>

export const _2SendPaymentsPublicRequestSchema = Schema.Struct({
  currencyCode: Schema.String,
  fields: FieldsSchema,
  installments: Schema.Number.check(Schema.isInt32()),
  installmentsInterestRate: Schema.Number.check(Schema.isInt32()),
  installmentsValue: Schema.Number.check(Schema.isInt32()),
  paymentSystem: Schema.Number.check(Schema.isInt32()),
  referenceValue: Schema.Number.check(Schema.isInt32()),
  transaction: TransactionSchema,
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type _2SendPaymentsPublicRequest = Schema.Schema.Type<
  typeof _2SendPaymentsPublicRequestSchema
>

export const Fields3Schema = Schema.Struct({
  accountId: Schema.String,
  address: Schema.NullOr(Schema.String),
  callbackUrl: Schema.String,
  firstDigits: Schema.String,
  validationCode: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      accountId: '44D964F2053642E888E3B23549937F87',
      address: null,
      callbackUrl: '',
      firstDigits: '411111',
      validationCode: '231',
    },
  ],
})

export type Fields3 = Schema.Schema.Type<typeof Fields3Schema>

export const _2SendPaymentsWithSavedCreditCardRequestSchema = Schema.Struct({
  currencyCode: Schema.String,
  fields: Fields3Schema,
  installments: Schema.Number.check(Schema.isInt32()),
  installmentsInterestRate: Schema.Number.check(Schema.isInt32()),
  installmentsValue: Schema.Number.check(Schema.isInt32()),
  paymentSystem: Schema.Number.check(Schema.isInt32()),
  referenceValue: Schema.Number.check(Schema.isInt32()),
  transaction: TransactionSchema,
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type _2SendPaymentsWithSavedCreditCardRequest = Schema.Schema.Type<
  typeof _2SendPaymentsWithSavedCreditCardRequestSchema
>

export const _3SendAdditionalDataRequestSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    [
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
  ],
})

export type _3SendAdditionalDataRequest = Schema.Schema.Type<
  typeof _3SendAdditionalDataRequestSchema
>

export const _4DoauthorizationRequestSchema = Schema.Struct({
  prepareForRecurrency: Schema.Boolean,
  softDescriptor: Schema.String,
  transactionId: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      prepareForRecurrency: false,
      softDescriptor: '{{accountName}}',
      transactionId: '{{transactionId}}',
    },
  ],
})

export type _4DoauthorizationRequest = Schema.Schema.Type<typeof _4DoauthorizationRequestSchema>

export const Payment1Schema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [
    {
      href: '/api/pvt/transactions/074D48049B19403A930FA848C6BE4AF9/payments/87055E7199A446519EB07F1243D5B8BE',
    },
  ],
})

export type Payment1 = Schema.Schema.Type<typeof Payment1Schema>

export const ActionSchema = Schema.Struct({
  connectorResponse: Schema.NullOr(Schema.String),
  date: Schema.String,
  payment: Payment1Schema,
  paymentId: Schema.String,
  type: Schema.String,
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const AntifraudSchema = Schema.Struct({
  affiliationId: Schema.NullOr(Schema.String),
  implementation: Schema.NullOr(Schema.String),
}).annotate({ jsonSchemaExamples: [{ affiliationId: null, implementation: null }] })

export type Antifraud = Schema.Schema.Type<typeof AntifraudSchema>

export const Antifraud1Schema = Schema.Struct({ affiliationId: Schema.String }).annotate({
  jsonSchemaExamples: [{ affiliationId: 'f952588c-8b41-41cc-a06f-c0f48f7320ef' }],
})

export type Antifraud1 = Schema.Schema.Type<typeof Antifraud1Schema>

export const CancellationsSchema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [
    { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/cancellations' },
  ],
})

export type Cancellations = Schema.Schema.Type<typeof CancellationsSchema>

export const CancelthetransactionRequestSchema = Schema.Struct({
  minicart: Schema.Struct({
    freight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    items: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    tax: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  })
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({
      description:
        'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
    }),
  value: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Value of the purchase.' }),
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({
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
    }),
  ),
)

export type CancelthetransactionRequest = Schema.Schema.Type<
  typeof CancelthetransactionRequestSchema
>

export const ConfigurationSchema = Schema.Struct({
  name: Schema.String,
  value: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { name: 'HowTo', value: 'https://developercielo.github.io/Habilitacao-meios-de-pagamento/' },
  ],
})

export type Configuration = Schema.Schema.Type<typeof ConfigurationSchema>

export const ConnectorSchema = Schema.Struct({
  affiliationId: Schema.String,
  implementation: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      affiliationId: 'e046d326-5421-45ab-95ae-f13d37f260b5',
      implementation: 'Vtex.PaymentGateway.Connectors.PromissoryConnector',
    },
  ],
})

export type Connector = Schema.Schema.Type<typeof ConnectorSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String,
  exception: Schema.NullOr(Schema.String),
  message: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ code: '1', exception: null, message: 'Value must be greater than Zero' }],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FieldSchema = Schema.Struct({ name: Schema.String, value: Schema.String }).annotate({
  jsonSchemaExamples: [{ name: 'owner', value: 'vtexappkey-appvtex' }],
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const Fields1Schema = Schema.Struct({ name: Schema.String, value: Schema.String }).annotate({
  jsonSchemaExamples: [{ name: 'affiliationId', value: 'c4016e3b-9ed9-4735-98dc-f803c93c5e5c' }],
})

export type Fields1 = Schema.Schema.Type<typeof Fields1Schema>

export const InsertAffiliationRequestSchema = Schema.Struct({
  configuration: Schema.Array(ConfigurationSchema).annotate({ description: '' }),
  implementation: Schema.String,
  isConfigured: Schema.Boolean,
  isdelivered: Schema.Boolean,
  name: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type InsertAffiliationRequest = Schema.Schema.Type<typeof InsertAffiliationRequestSchema>

export const IssuerSchema = Schema.Struct({ name: Schema.NullOr(Schema.String) }).annotate({
  jsonSchemaExamples: [{ name: null }],
})

export type Issuer = Schema.Schema.Type<typeof IssuerSchema>

export const PaymentSystemSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  implementation: Schema.NullOr(Schema.String),
  name: Schema.String,
}).annotate({ jsonSchemaExamples: [{ id: 47, implementation: null, name: 'Cash' }] })

export type PaymentSystem = Schema.Schema.Type<typeof PaymentSystemSchema>

export const SalesChannelSchema = Schema.Struct({ id: Schema.String }).annotate({
  jsonSchemaExamples: [{ id: ':ALL:' }],
})

export type SalesChannel = Schema.Schema.Type<typeof SalesChannelSchema>

export const InsertRuleRequestSchema = Schema.Struct({
  antifraud: AntifraudSchema,
  beginDate: Schema.NullOr(Schema.String),
  condition: Schema.NullOr(Schema.String),
  connector: ConnectorSchema,
  country: Schema.NullOr(Schema.String),
  dateIntervals: Schema.NullOr(Schema.String),
  enabled: Schema.Boolean,
  endDate: Schema.NullOr(Schema.String),
  installmentOptions: Schema.NullOr(Schema.String),
  installmentsService: Schema.NullOr(Schema.String),
  isDefault: Schema.Boolean,
  isSelfAuthorized: Schema.NullOr(Schema.String),
  issuer: IssuerSchema,
  multiMerchantList: Schema.NullOr(Schema.String),
  name: Schema.String,
  paymentSystem: PaymentSystemSchema,
  requiresAuthentication: Schema.NullOr(Schema.String),
  salesChannels: Schema.Array(SalesChannelSchema).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type InsertRuleRequest = Schema.Schema.Type<typeof InsertRuleRequestSchema>

export const OptionSchema = Schema.Struct({
  interestRate: Schema.Number,
  quantity: Schema.Number.check(Schema.isInt32()),
  value: Schema.Number,
}).annotate({ jsonSchemaExamples: [{ interestRate: 0, quantity: 1, value: 10 }] })

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const SelfSchema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [{ href: '/api/pvt/payment-systems/2' }],
})

export type Self = Schema.Schema.Type<typeof SelfSchema>

export const PaymentSchema = Schema.Struct({
  bin: Schema.NullOr(Schema.String),
  id: Schema.Number.check(Schema.isInt32()),
  isDefault: Schema.Boolean,
  name: Schema.NullOr(Schema.String),
  self: SelfSchema,
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      bin: null,
      id: 2,
      isDefault: false,
      name: 'ERedeV2 - Nova Visa',
      self: { href: '/api/pvt/payment-systems/2' },
      value: 10,
    },
  ],
})

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const InstallmentSchema = Schema.Struct({
  options: Schema.Array(OptionSchema).annotate({ description: '' }),
  payment: PaymentSchema,
}).annotate({
  jsonSchemaExamples: [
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
  ],
})

export type Installment = Schema.Schema.Type<typeof InstallmentSchema>

export const InstallmentOptionsSchema = Schema.Struct({
  interestRateMethod: Schema.NullOr(Schema.String),
}).annotate({ jsonSchemaExamples: [{ interestRateMethod: null }] })

export type InstallmentOptions = Schema.Schema.Type<typeof InstallmentOptionsSchema>

export const InteractionsSchema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [
    { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/interactions' },
  ],
})

export type Interactions = Schema.Schema.Type<typeof InteractionsSchema>

export const InvalidRequestValueSchema = Schema.Struct({ error: ErrorSchema }).annotate({
  jsonSchemaExamples: [
    { error: { code: '1', exception: null, message: 'Value must be greater than Zero' } },
  ],
})

export type InvalidRequestValue = Schema.Schema.Type<typeof InvalidRequestValueSchema>

export const PaymentDetailsResponseSchema = Schema.Struct({
  ConnectorResponses: Schema.NullOr(Schema.String),
  ShowConnectorResponses: Schema.Boolean,
  allowInstallments: Schema.Boolean,
  allowIssuer: Schema.Boolean,
  allowNotification: Schema.Boolean,
  connector: Schema.String,
  connectorResponse: Schema.NullOr(Schema.String),
  currencyCode: Schema.NullOr(Schema.String),
  description: Schema.NullOr(Schema.String),
  fields: Schema.Array(Fields1Schema).annotate({ description: '' }),
  group: Schema.String,
  id: Schema.String,
  installments: Schema.Number.check(Schema.isInt32()),
  installmentsInterestRate: Schema.Number.check(Schema.isInt32()),
  installmentsValue: Schema.Number.check(Schema.isInt32()),
  isAvailable: Schema.Boolean,
  isCustom: Schema.Boolean,
  merchantName: Schema.NullOr(Schema.String),
  paymentSystem: Schema.Number.check(Schema.isInt32()),
  paymentSystemName: Schema.String,
  provider: Schema.NullOr(Schema.String),
  referenceValue: Schema.Number.check(Schema.isInt32()),
  returnCode: Schema.NullOr(Schema.String),
  returnMessage: Schema.NullOr(Schema.String),
  self: SelfSchema,
  sheets: Schema.NullOr(Schema.String),
  status: Schema.String,
  tid: Schema.NullOr(Schema.String),
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type PaymentDetailsResponse = Schema.Schema.Type<typeof PaymentDetailsResponseSchema>

export const RuleSchema = Schema.Struct({
  antifraudImplementation: Schema.NullOr(Schema.String),
  connectorImplementation: Schema.String,
  id: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      antifraudImplementation: null,
      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PayPalPlusConnector',
      id: '2d062b92-f247-4935-a237-8e309e2b4422',
    },
  ],
})

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const ValidatorSchema = Schema.Struct({
  cardCodeMask: Schema.NullOr(Schema.String),
  cardCodeRegex: Schema.NullOr(Schema.String),
  mask: Schema.NullOr(Schema.String),
  regex: Schema.NullOr(Schema.String),
  useBillingAddress: Schema.Boolean,
  useCardHolderName: Schema.Boolean,
  useCvv: Schema.Boolean,
  useExpirationDate: Schema.Boolean,
  validCardLengths: Schema.NullOr(Schema.String),
  weights: Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))).annotate({
    description: '',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type Validator = Schema.Schema.Type<typeof ValidatorSchema>

export const PaymentSystemsResponseSchema = Schema.Struct({
  affiliationId: Schema.NullOr(Schema.String),
  allowCommercialCondition: Schema.Boolean,
  allowCommercialPolicy: Schema.Boolean,
  allowCountry: Schema.Boolean,
  allowInstallments: Schema.Boolean,
  allowIssuer: Schema.Boolean,
  allowMultiple: Schema.Boolean,
  allowNotification: Schema.Boolean,
  allowPeriod: Schema.Boolean,
  antifraudConnectorImplementation: Schema.NullOr(Schema.String),
  connectorId: Schema.Number.check(Schema.isInt32()),
  connectorImplementation: Schema.String,
  description: Schema.NullOr(Schema.String),
  dueDate: Schema.String,
  fields: Schema.NullOr(Schema.String),
  groupName: Schema.String,
  id: Schema.Number.check(Schema.isInt32()),
  implementation: Schema.String,
  isAvailable: Schema.Boolean,
  isCustom: Schema.Boolean,
  isSelfAuthorized: Schema.Boolean,
  name: Schema.String,
  requiresDocument: Schema.Boolean,
  requiresPhone: Schema.Boolean,
  rules: Schema.Array(RuleSchema).annotate({ description: '' }),
  validator: ValidatorSchema,
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type PaymentSystemsResponse = Schema.Schema.Type<typeof PaymentSystemsResponseSchema>

export const PaymentsSchema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/payments' }],
})

export type Payments = Schema.Schema.Type<typeof PaymentsSchema>

export const PaymentsByTransactionResponseSchema = Schema.Struct({
  ConnectorResponses: Schema.NullOr(Schema.String),
  ShowConnectorResponses: Schema.Boolean,
  allowInstallments: Schema.Boolean,
  allowIssuer: Schema.Boolean,
  allowNotification: Schema.Boolean,
  connector: Schema.String,
  connectorResponse: Schema.NullOr(Schema.String),
  currencyCode: Schema.NullOr(Schema.String),
  description: Schema.NullOr(Schema.String),
  fields: Schema.Array(Fields1Schema).annotate({ description: '' }),
  group: Schema.String,
  id: Schema.String,
  installments: Schema.Number.check(Schema.isInt32()),
  installmentsInterestRate: Schema.Number.check(Schema.isInt32()),
  installmentsValue: Schema.Number.check(Schema.isInt32()),
  isAvailable: Schema.Boolean,
  isCustom: Schema.Boolean,
  merchantName: Schema.NullOr(Schema.String),
  paymentSystem: Schema.Number.check(Schema.isInt32()),
  paymentSystemName: Schema.String,
  provider: Schema.NullOr(Schema.String),
  referenceValue: Schema.Number.check(Schema.isInt32()),
  returnCode: Schema.NullOr(Schema.String),
  returnMessage: Schema.NullOr(Schema.String),
  self: SelfSchema,
  sheets: Schema.NullOr(Schema.String),
  status: Schema.String,
  tid: Schema.NullOr(Schema.String),
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type PaymentsByTransactionResponse = Schema.Schema.Type<
  typeof PaymentsByTransactionResponseSchema
>

export const ReceivePaymentsResponseSchema = Schema.Struct({
  ConnectorResponses: Schema.NullOr(Schema.String),
  ShowConnectorResponses: Schema.Boolean,
  allowInstallments: Schema.Boolean,
  allowIssuer: Schema.Boolean,
  allowNotification: Schema.Boolean,
  connector: Schema.String,
  connectorResponse: Schema.NullOr(Schema.String),
  currencyCode: Schema.NullOr(Schema.String),
  description: Schema.NullOr(Schema.String),
  fields: Schema.Array(Fields1Schema).annotate({ description: '' }),
  group: Schema.String,
  id: Schema.String,
  installments: Schema.Number.check(Schema.isInt32()),
  installmentsInterestRate: Schema.Number.check(Schema.isInt32()),
  installmentsValue: Schema.Number.check(Schema.isInt32()),
  isAvailable: Schema.Boolean,
  isCustom: Schema.Boolean,
  merchantName: Schema.NullOr(Schema.String),
  paymentSystem: Schema.Number.check(Schema.isInt32()),
  paymentSystemName: Schema.String,
  provider: Schema.NullOr(Schema.String),
  referenceValue: Schema.Number.check(Schema.isInt32()),
  returnCode: Schema.NullOr(Schema.String),
  returnMessage: Schema.NullOr(Schema.String),
  self: SelfSchema,
  sheets: Schema.NullOr(Schema.String),
  status: Schema.String,
  tid: Schema.NullOr(Schema.String),
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type ReceivePaymentsResponse = Schema.Schema.Type<typeof ReceivePaymentsResponseSchema>

export const RefundsSchema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/refunds' }],
})

export type Refunds = Schema.Schema.Type<typeof RefundsSchema>

export const RefundthetransactionRequestSchema = Schema.Struct({
  minicart: Schema.Struct({
    freight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    items: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    tax: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  })
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({
      description:
        'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
    }),
  value: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Value of the purchase.' }),
}).pipe(
  Schema.withDecodingDefault(
    Effect.succeed({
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
    }),
  ),
)

export type RefundthetransactionRequest = Schema.Schema.Type<
  typeof RefundthetransactionRequestSchema
>

export const RequestSchema = Schema.Struct({
  date: Schema.String,
  id: Schema.String,
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    { date: '2018-06-05T13:08:22', id: 'AFB933448FFD4867BF82BCC7026A082C', value: 4499000 },
  ],
})

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const RuleByIdRequestSchema = Schema.Struct({
  antifraud: Antifraud1Schema,
  beginDate: Schema.String,
  condition: Schema.NullOr(Schema.String),
  connector: ConnectorSchema,
  country: Schema.NullOr(Schema.String),
  dateIntervals: Schema.NullOr(Schema.String),
  enabled: Schema.Boolean,
  endDate: Schema.String,
  id: Schema.String,
  installmentOptions: InstallmentOptionsSchema,
  isDefault: Schema.NullOr(Schema.String),
  isSelfAuthorized: Schema.NullOr(Schema.String),
  issuer: IssuerSchema,
  multiMerchantList: Schema.NullOr(Schema.String),
  name: Schema.String,
  paymentSystem: PaymentSystemSchema,
  salesChannels: Schema.Array(SalesChannelSchema).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type RuleByIdRequest = Schema.Schema.Type<typeof RuleByIdRequestSchema>

export const SettleResponseSchema = Schema.Struct({
  cancelledValue: Schema.Number.check(Schema.isInt32()),
  connectorRefundedValue: Schema.Number.check(Schema.isInt32()),
  message: Schema.NullOr(Schema.String),
  processingDate: Schema.String,
  refundedToken: Schema.NullOr(Schema.String),
  refundedValue: Schema.Number.check(Schema.isInt32()),
  status: Schema.Number.check(Schema.isInt32()),
  statusDetail: Schema.String,
  token: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type SettleResponse = Schema.Schema.Type<typeof SettleResponseSchema>

export const SettlementsSchema = Schema.Struct({ href: Schema.String }).annotate({
  jsonSchemaExamples: [
    { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/settlements' },
  ],
})

export type Settlements = Schema.Schema.Type<typeof SettlementsSchema>

export const SettlethetransactionRequestSchema = Schema.Struct({
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ value: 100 }] })

export type SettlethetransactionRequest = Schema.Schema.Type<
  typeof SettlethetransactionRequestSchema
>

export const StartTransactionResponseSchema = Schema.Struct({
  acceptHeader: Schema.NullOr(Schema.String),
  antifraudAffiliationId: Schema.NullOr(Schema.String),
  antifraudTid: Schema.NullOr(Schema.String),
  authorizationDate: Schema.NullOr(Schema.String),
  authorizationToken: Schema.NullOr(Schema.String),
  buyer: Schema.NullOr(Schema.String),
  cancelationDate: Schema.NullOr(Schema.String),
  cancelationToken: Schema.NullOr(Schema.String),
  cancellations: CancellationsSchema,
  channel: Schema.String,
  commitmentDate: Schema.NullOr(Schema.String),
  commitmentToken: Schema.NullOr(Schema.String),
  fields: Schema.Array(FieldSchema).annotate({ description: '' }),
  id: Schema.String,
  interactions: InteractionsSchema,
  ipAddress: Schema.NullOr(Schema.String),
  markedForRecurrence: Schema.Boolean,
  owner: Schema.String,
  payments: PaymentsSchema,
  receiverUri: Schema.String,
  referenceKey: Schema.String,
  refundingDate: Schema.NullOr(Schema.String),
  refundingToken: Schema.NullOr(Schema.String),
  refunds: RefundsSchema,
  salesChannel: Schema.String,
  settlements: SettlementsSchema,
  softDescriptor: Schema.NullOr(Schema.String),
  startDate: Schema.String,
  status: Schema.String,
  timeoutStatus: Schema.Number.check(Schema.isInt32()),
  totalRefunds: Schema.Number,
  transactionId: Schema.String,
  urn: Schema.NullOr(Schema.String),
  userAgent: Schema.NullOr(Schema.String),
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type StartTransactionResponse = Schema.Schema.Type<typeof StartTransactionResponseSchema>

export const TransactionDetailsResponseSchema = Schema.Struct({
  acceptHeader: Schema.String,
  antifraudAffiliationId: Schema.NullOr(Schema.String),
  antifraudTid: Schema.NullOr(Schema.String),
  authorizationDate: Schema.NullOr(Schema.String),
  authorizationToken: Schema.NullOr(Schema.String),
  buyer: Schema.NullOr(Schema.String),
  cancelationDate: Schema.NullOr(Schema.String),
  cancelationToken: Schema.NullOr(Schema.String),
  cancellations: CancellationsSchema,
  channel: Schema.String,
  commitmentDate: Schema.NullOr(Schema.String),
  commitmentToken: Schema.NullOr(Schema.String),
  fields: Schema.Array(Fields1Schema).annotate({ description: '' }),
  id: Schema.String,
  interactions: InteractionsSchema,
  ipAddress: Schema.String,
  markedForRecurrence: Schema.Boolean,
  owner: Schema.String,
  payments: PaymentsSchema,
  receiverUri: Schema.NullOr(Schema.String),
  referenceKey: Schema.String,
  refundingDate: Schema.NullOr(Schema.String),
  refundingToken: Schema.NullOr(Schema.String),
  refunds: RefundsSchema,
  salesChannel: Schema.String,
  settlements: SettlementsSchema,
  softDescriptor: Schema.NullOr(Schema.String),
  startDate: Schema.String,
  status: Schema.String,
  timeoutStatus: Schema.Number.check(Schema.isInt32()),
  totalRefunds: Schema.Number,
  transactionId: Schema.String,
  urn: Schema.NullOr(Schema.String),
  userAgent: Schema.String,
  value: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type TransactionDetailsResponse = Schema.Schema.Type<typeof TransactionDetailsResponseSchema>

export const TransactionSettlementDetailsSchema = Schema.Struct({
  actions: Schema.Array(ActionSchema).annotate({ description: '' }),
  requests: Schema.Array(RequestSchema).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type TransactionSettlementDetails = Schema.Schema.Type<
  typeof TransactionSettlementDetailsSchema
>

export const UpdateAffiliationRequestSchema = Schema.Struct({
  configuration: Schema.Array(ConfigurationSchema).annotate({ description: '' }),
  id: Schema.String,
  implementation: Schema.String,
  isConfigured: Schema.Boolean,
  isdelivered: Schema.Boolean,
  name: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type UpdateAffiliationRequest = Schema.Schema.Type<typeof UpdateAffiliationRequestSchema>

export const ValidRequestSchema = Schema.Struct({
  installments: Schema.Array(InstallmentSchema).annotate({ description: '' }),
  value: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type ValidRequest = Schema.Schema.Type<typeof ValidRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiPubTransactionsTransactionIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ orderId: Schema.String.annotate({ jsonSchemaExamples: ['{{orderId}}'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(_2SendPaymentsPublicRequestSchema).annotate({ description: '' }),
  ),
})

export const getApiPvtAffiliationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const postApiPvtAffiliationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InsertAffiliationRequestSchema),
})

export const getApiPvtAffiliationsAffiliationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      affiliationId: Schema.String.annotate({
        jsonSchemaExamples: ['e046d326-5421-45ab-95ae-f13d37f260b5'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const putApiPvtAffiliationsAffiliationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      affiliationId: Schema.String.annotate({
        jsonSchemaExamples: ['e046d326-5421-45ab-95ae-f13d37f260b5'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateAffiliationRequestSchema),
})

export const getApiPvtInstallmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'request.value': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [10] }),
      'request.salesChannel': Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      'request.paymentDetails[0].id': Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [2] }),
      ),
      'request.paymentDetails[0].value': Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [10] }),
      ),
      'request.paymentDetails[0].bin': Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [411111] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getApiPvtMerchantsPaymentSystemsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const getApiPvtRulesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const postApiPvtRulesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(InsertRuleRequestSchema),
})

export const getApiPvtRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const putApiPvtRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RuleByIdRequestSchema),
})

export const deleteApiPvtRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const postApiPvtTransactionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(_1CreateanewtransactionRequestSchema),
})

export const getApiPvtTransactionsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const postApiPvtTransactionsTransactionIdAdditionalDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of data that will be added to the transaction.',
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({ description: 'Data to be added to the transaction.' }),
      ),
    }).annotate({ description: '' }),
  ),
})

export const postApiPvtTransactionsTransactionIdAuthorizationRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(_4DoauthorizationRequestSchema),
})

export const postApiPvtTransactionsTransactionIdCancellationRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CancelthetransactionRequestSchema),
})

export const postApiPvtTransactionsTransactionIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(_2SendPaymentsWithSavedCreditCardRequestSchema).annotate({ description: '' }),
  ),
})

export const getApiPvtTransactionsTransactionIdPaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ transactionId: Schema.String, paymentId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
})

export const postApiPvtTransactionsTransactionIdRefundingRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(RefundthetransactionRequestSchema),
})

export const postApiPvtTransactionsTransactionIdSettlementRequestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SettlethetransactionRequestSchema),
  response: Schema.toStandardSchemaV1(SettleResponseSchema),
})

export const getApiPvtTransactionsTransactionIdSettlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-provider-api-appkey': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
      }),
      'x-provider-api-apptoken': Schema.String.annotate({
        jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
      }),
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransactionSettlementDetailsSchema),
})
