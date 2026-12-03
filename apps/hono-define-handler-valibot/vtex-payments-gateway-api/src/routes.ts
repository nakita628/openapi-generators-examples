import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const _1CreateanewtransactionRequestSchema = v.pipe(
  v.object({
    channel: v.string(),
    referenceId: v.string(),
    salesChannel: v.string(),
    urn: v.optional(v.string()),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
      {
        channel: '{{accountName}}',
        referenceId: '1234567',
        salesChannel: '1',
        urn: '',
        value: 100,
      },
    ],
  }),
)

export type _1CreateanewtransactionRequest = v.InferOutput<
  typeof _1CreateanewtransactionRequestSchema
>

export const FieldsSchema = v.pipe(
  v.object({
    accountId: v.string(),
    address: v.nullable(v.string()),
    callbackUrl: v.string(),
    cardNumber: v.string(),
    document: v.string(),
    dueDate: v.string(),
    holderName: v.string(),
    validationCode: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type Fields = v.InferOutput<typeof FieldsSchema>

export const TransactionSchema = v.pipe(
  v.object({ id: v.string(), merchantName: v.string() }),
  v.metadata({ examples: [{ id: '{{transactionId}}', merchantName: '{{accountName}}' }] }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const _2SendPaymentsPrivateRequestSchema = v.pipe(
  v.object({
    currencyCode: v.string(),
    fields: FieldsSchema,
    installments: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    installmentsInterestRate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    installmentsValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    paymentSystem: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referenceValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    transaction: TransactionSchema,
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type _2SendPaymentsPrivateRequest = v.InferOutput<typeof _2SendPaymentsPrivateRequestSchema>

export const _2SendPaymentsPublicRequestSchema = v.pipe(
  v.object({
    currencyCode: v.string(),
    fields: FieldsSchema,
    installments: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    installmentsInterestRate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    installmentsValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    paymentSystem: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referenceValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    transaction: TransactionSchema,
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type _2SendPaymentsPublicRequest = v.InferOutput<typeof _2SendPaymentsPublicRequestSchema>

export const Fields3Schema = v.pipe(
  v.object({
    accountId: v.string(),
    address: v.nullable(v.string()),
    callbackUrl: v.string(),
    firstDigits: v.string(),
    validationCode: v.string(),
  }),
  v.metadata({
    examples: [
      {
        accountId: '44D964F2053642E888E3B23549937F87',
        address: null,
        callbackUrl: '',
        firstDigits: '411111',
        validationCode: '231',
      },
    ],
  }),
)

export type Fields3 = v.InferOutput<typeof Fields3Schema>

export const _2SendPaymentsWithSavedCreditCardRequestSchema = v.pipe(
  v.object({
    currencyCode: v.string(),
    fields: Fields3Schema,
    installments: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    installmentsInterestRate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    installmentsValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    paymentSystem: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referenceValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    transaction: TransactionSchema,
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type _2SendPaymentsWithSavedCreditCardRequest = v.InferOutput<
  typeof _2SendPaymentsWithSavedCreditCardRequestSchema
>

export const _3SendAdditionalDataRequestSchema = v.pipe(
  v.object({ name: v.string(), value: v.string() }),
  v.metadata({
    examples: [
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
  }),
)

export type _3SendAdditionalDataRequest = v.InferOutput<typeof _3SendAdditionalDataRequestSchema>

export const _4DoauthorizationRequestSchema = v.pipe(
  v.object({
    prepareForRecurrency: v.boolean(),
    softDescriptor: v.string(),
    transactionId: v.string(),
  }),
  v.metadata({
    examples: [
      {
        prepareForRecurrency: false,
        softDescriptor: '{{accountName}}',
        transactionId: '{{transactionId}}',
      },
    ],
  }),
)

export type _4DoauthorizationRequest = v.InferOutput<typeof _4DoauthorizationRequestSchema>

export const Payment1Schema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({
    examples: [
      {
        href: '/api/pvt/transactions/074D48049B19403A930FA848C6BE4AF9/payments/87055E7199A446519EB07F1243D5B8BE',
      },
    ],
  }),
)

export type Payment1 = v.InferOutput<typeof Payment1Schema>

export const ActionSchema = v.pipe(
  v.object({
    connectorResponse: v.nullable(v.string()),
    date: v.string(),
    payment: Payment1Schema,
    paymentId: v.string(),
    type: v.string(),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const AntifraudSchema = v.pipe(
  v.object({ affiliationId: v.nullable(v.string()), implementation: v.nullable(v.string()) }),
  v.metadata({ examples: [{ affiliationId: null, implementation: null }] }),
)

export type Antifraud = v.InferOutput<typeof AntifraudSchema>

export const Antifraud1Schema = v.pipe(
  v.object({ affiliationId: v.string() }),
  v.metadata({ examples: [{ affiliationId: 'f952588c-8b41-41cc-a06f-c0f48f7320ef' }] }),
)

export type Antifraud1 = v.InferOutput<typeof Antifraud1Schema>

export const CancellationsSchema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/cancellations' }],
  }),
)

export type Cancellations = v.InferOutput<typeof CancellationsSchema>

export const CancelthetransactionRequestSchema = v.optional(
  v.object({
    minicart: v.pipe(
      v.optional(
        v.partial(
          v.object({
            freight: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            items: v.array(v.any()),
            tax: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          }),
        ),
        {},
      ),
      v.description(
        'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
      ),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Value of the purchase.'),
    ),
  }),
  {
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
)

export type CancelthetransactionRequest = v.InferOutput<typeof CancelthetransactionRequestSchema>

export const ConfigurationSchema = v.pipe(
  v.object({ name: v.string(), value: v.string() }),
  v.metadata({
    examples: [
      { name: 'HowTo', value: 'https://developercielo.github.io/Habilitacao-meios-de-pagamento/' },
    ],
  }),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

export const ConnectorSchema = v.pipe(
  v.object({ affiliationId: v.string(), implementation: v.string() }),
  v.metadata({
    examples: [
      {
        affiliationId: 'e046d326-5421-45ab-95ae-f13d37f260b5',
        implementation: 'Vtex.PaymentGateway.Connectors.PromissoryConnector',
      },
    ],
  }),
)

export type Connector = v.InferOutput<typeof ConnectorSchema>

export const ErrorSchema = v.pipe(
  v.object({ code: v.string(), exception: v.nullable(v.string()), message: v.string() }),
  v.metadata({
    examples: [{ code: '1', exception: null, message: 'Value must be greater than Zero' }],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FieldSchema = v.pipe(
  v.object({ name: v.string(), value: v.string() }),
  v.metadata({ examples: [{ name: 'owner', value: 'vtexappkey-appvtex' }] }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const Fields1Schema = v.pipe(
  v.object({ name: v.string(), value: v.string() }),
  v.metadata({
    examples: [{ name: 'affiliationId', value: 'c4016e3b-9ed9-4735-98dc-f803c93c5e5c' }],
  }),
)

export type Fields1 = v.InferOutput<typeof Fields1Schema>

export const InsertAffiliationRequestSchema = v.pipe(
  v.object({
    configuration: v.pipe(v.array(ConfigurationSchema), v.description('')),
    implementation: v.string(),
    isConfigured: v.boolean(),
    isdelivered: v.boolean(),
    name: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type InsertAffiliationRequest = v.InferOutput<typeof InsertAffiliationRequestSchema>

export const IssuerSchema = v.pipe(
  v.object({ name: v.nullable(v.string()) }),
  v.metadata({ examples: [{ name: null }] }),
)

export type Issuer = v.InferOutput<typeof IssuerSchema>

export const PaymentSystemSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    implementation: v.nullable(v.string()),
    name: v.string(),
  }),
  v.metadata({ examples: [{ id: 47, implementation: null, name: 'Cash' }] }),
)

export type PaymentSystem = v.InferOutput<typeof PaymentSystemSchema>

export const SalesChannelSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ examples: [{ id: ':ALL:' }] }),
)

export type SalesChannel = v.InferOutput<typeof SalesChannelSchema>

export const InsertRuleRequestSchema = v.pipe(
  v.object({
    antifraud: AntifraudSchema,
    beginDate: v.nullable(v.string()),
    condition: v.nullable(v.string()),
    connector: ConnectorSchema,
    country: v.nullable(v.string()),
    dateIntervals: v.nullable(v.string()),
    enabled: v.boolean(),
    endDate: v.nullable(v.string()),
    installmentOptions: v.nullable(v.string()),
    installmentsService: v.nullable(v.string()),
    isDefault: v.boolean(),
    isSelfAuthorized: v.nullable(v.string()),
    issuer: IssuerSchema,
    multiMerchantList: v.nullable(v.string()),
    name: v.string(),
    paymentSystem: PaymentSystemSchema,
    requiresAuthentication: v.nullable(v.string()),
    salesChannels: v.pipe(v.array(SalesChannelSchema), v.description('')),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type InsertRuleRequest = v.InferOutput<typeof InsertRuleRequestSchema>

export const OptionSchema = v.pipe(
  v.object({
    interestRate: v.number(),
    quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    value: v.number(),
  }),
  v.metadata({ examples: [{ interestRate: 0, quantity: 1, value: 10 }] }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const SelfSchema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({ examples: [{ href: '/api/pvt/payment-systems/2' }] }),
)

export type Self = v.InferOutput<typeof SelfSchema>

export const PaymentSchema = v.pipe(
  v.object({
    bin: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    isDefault: v.boolean(),
    name: v.nullable(v.string()),
    self: SelfSchema,
    value: v.number(),
  }),
  v.metadata({
    examples: [
      {
        bin: null,
        id: 2,
        isDefault: false,
        name: 'ERedeV2 - Nova Visa',
        self: { href: '/api/pvt/payment-systems/2' },
        value: 10,
      },
    ],
  }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const InstallmentSchema = v.pipe(
  v.object({ options: v.pipe(v.array(OptionSchema), v.description('')), payment: PaymentSchema }),
  v.metadata({
    examples: [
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
  }),
)

export type Installment = v.InferOutput<typeof InstallmentSchema>

export const InstallmentOptionsSchema = v.pipe(
  v.object({ interestRateMethod: v.nullable(v.string()) }),
  v.metadata({ examples: [{ interestRateMethod: null }] }),
)

export type InstallmentOptions = v.InferOutput<typeof InstallmentOptionsSchema>

export const InteractionsSchema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/interactions' }],
  }),
)

export type Interactions = v.InferOutput<typeof InteractionsSchema>

export const InvalidRequestValueSchema = v.pipe(
  v.object({ error: ErrorSchema }),
  v.metadata({
    examples: [
      { error: { code: '1', exception: null, message: 'Value must be greater than Zero' } },
    ],
  }),
)

export type InvalidRequestValue = v.InferOutput<typeof InvalidRequestValueSchema>

export const PaymentDetailsResponseSchema = v.pipe(
  v.object({
    ConnectorResponses: v.nullable(v.string()),
    ShowConnectorResponses: v.boolean(),
    allowInstallments: v.boolean(),
    allowIssuer: v.boolean(),
    allowNotification: v.boolean(),
    connector: v.string(),
    connectorResponse: v.nullable(v.string()),
    currencyCode: v.nullable(v.string()),
    description: v.nullable(v.string()),
    fields: v.pipe(v.array(Fields1Schema), v.description('')),
    group: v.string(),
    id: v.string(),
    installments: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    installmentsInterestRate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    installmentsValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    isAvailable: v.boolean(),
    isCustom: v.boolean(),
    merchantName: v.nullable(v.string()),
    paymentSystem: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    paymentSystemName: v.string(),
    provider: v.nullable(v.string()),
    referenceValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    returnCode: v.nullable(v.string()),
    returnMessage: v.nullable(v.string()),
    self: SelfSchema,
    sheets: v.nullable(v.string()),
    status: v.string(),
    tid: v.nullable(v.string()),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type PaymentDetailsResponse = v.InferOutput<typeof PaymentDetailsResponseSchema>

export const RuleSchema = v.pipe(
  v.object({
    antifraudImplementation: v.nullable(v.string()),
    connectorImplementation: v.string(),
    id: v.string(),
  }),
  v.metadata({
    examples: [
      {
        antifraudImplementation: null,
        connectorImplementation: 'Vtex.PaymentGateway.Connectors.PayPalPlusConnector',
        id: '2d062b92-f247-4935-a237-8e309e2b4422',
      },
    ],
  }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const ValidatorSchema = v.pipe(
  v.object({
    cardCodeMask: v.nullable(v.string()),
    cardCodeRegex: v.nullable(v.string()),
    mask: v.nullable(v.string()),
    regex: v.nullable(v.string()),
    useBillingAddress: v.boolean(),
    useCardHolderName: v.boolean(),
    useCvv: v.boolean(),
    useExpirationDate: v.boolean(),
    validCardLengths: v.nullable(v.string()),
    weights: v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(''),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type Validator = v.InferOutput<typeof ValidatorSchema>

export const PaymentSystemsResponseSchema = v.pipe(
  v.object({
    affiliationId: v.nullable(v.string()),
    allowCommercialCondition: v.boolean(),
    allowCommercialPolicy: v.boolean(),
    allowCountry: v.boolean(),
    allowInstallments: v.boolean(),
    allowIssuer: v.boolean(),
    allowMultiple: v.boolean(),
    allowNotification: v.boolean(),
    allowPeriod: v.boolean(),
    antifraudConnectorImplementation: v.nullable(v.string()),
    connectorId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    connectorImplementation: v.string(),
    description: v.nullable(v.string()),
    dueDate: v.string(),
    fields: v.nullable(v.string()),
    groupName: v.string(),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    implementation: v.string(),
    isAvailable: v.boolean(),
    isCustom: v.boolean(),
    isSelfAuthorized: v.boolean(),
    name: v.string(),
    requiresDocument: v.boolean(),
    requiresPhone: v.boolean(),
    rules: v.pipe(v.array(RuleSchema), v.description('')),
    validator: ValidatorSchema,
  }),
  v.metadata({
    examples: [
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
  }),
)

export type PaymentSystemsResponse = v.InferOutput<typeof PaymentSystemsResponseSchema>

export const PaymentsSchema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/payments' }],
  }),
)

export type Payments = v.InferOutput<typeof PaymentsSchema>

export const PaymentsByTransactionResponseSchema = v.pipe(
  v.object({
    ConnectorResponses: v.nullable(v.string()),
    ShowConnectorResponses: v.boolean(),
    allowInstallments: v.boolean(),
    allowIssuer: v.boolean(),
    allowNotification: v.boolean(),
    connector: v.string(),
    connectorResponse: v.nullable(v.string()),
    currencyCode: v.nullable(v.string()),
    description: v.nullable(v.string()),
    fields: v.pipe(v.array(Fields1Schema), v.description('')),
    group: v.string(),
    id: v.string(),
    installments: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    installmentsInterestRate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    installmentsValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    isAvailable: v.boolean(),
    isCustom: v.boolean(),
    merchantName: v.nullable(v.string()),
    paymentSystem: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    paymentSystemName: v.string(),
    provider: v.nullable(v.string()),
    referenceValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    returnCode: v.nullable(v.string()),
    returnMessage: v.nullable(v.string()),
    self: SelfSchema,
    sheets: v.nullable(v.string()),
    status: v.string(),
    tid: v.nullable(v.string()),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type PaymentsByTransactionResponse = v.InferOutput<
  typeof PaymentsByTransactionResponseSchema
>

export const ReceivePaymentsResponseSchema = v.pipe(
  v.object({
    ConnectorResponses: v.nullable(v.string()),
    ShowConnectorResponses: v.boolean(),
    allowInstallments: v.boolean(),
    allowIssuer: v.boolean(),
    allowNotification: v.boolean(),
    connector: v.string(),
    connectorResponse: v.nullable(v.string()),
    currencyCode: v.nullable(v.string()),
    description: v.nullable(v.string()),
    fields: v.pipe(v.array(Fields1Schema), v.description('')),
    group: v.string(),
    id: v.string(),
    installments: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    installmentsInterestRate: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    installmentsValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    isAvailable: v.boolean(),
    isCustom: v.boolean(),
    merchantName: v.nullable(v.string()),
    paymentSystem: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    paymentSystemName: v.string(),
    provider: v.nullable(v.string()),
    referenceValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    returnCode: v.nullable(v.string()),
    returnMessage: v.nullable(v.string()),
    self: SelfSchema,
    sheets: v.nullable(v.string()),
    status: v.string(),
    tid: v.nullable(v.string()),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type ReceivePaymentsResponse = v.InferOutput<typeof ReceivePaymentsResponseSchema>

export const RefundsSchema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/refunds' }],
  }),
)

export type Refunds = v.InferOutput<typeof RefundsSchema>

export const RefundthetransactionRequestSchema = v.optional(
  v.object({
    minicart: v.pipe(
      v.optional(
        v.partial(
          v.object({
            freight: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            items: v.array(v.any()),
            tax: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          }),
        ),
        {},
      ),
      v.description(
        'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
      ),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Value of the purchase.'),
    ),
  }),
  {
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
)

export type RefundthetransactionRequest = v.InferOutput<typeof RefundthetransactionRequestSchema>

export const RequestSchema = v.pipe(
  v.object({
    date: v.string(),
    id: v.string(),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
      { date: '2018-06-05T13:08:22', id: 'AFB933448FFD4867BF82BCC7026A082C', value: 4499000 },
    ],
  }),
)

export type Request = v.InferOutput<typeof RequestSchema>

export const RuleByIdRequestSchema = v.pipe(
  v.object({
    antifraud: Antifraud1Schema,
    beginDate: v.string(),
    condition: v.nullable(v.string()),
    connector: ConnectorSchema,
    country: v.nullable(v.string()),
    dateIntervals: v.nullable(v.string()),
    enabled: v.boolean(),
    endDate: v.string(),
    id: v.string(),
    installmentOptions: InstallmentOptionsSchema,
    isDefault: v.nullable(v.string()),
    isSelfAuthorized: v.nullable(v.string()),
    issuer: IssuerSchema,
    multiMerchantList: v.nullable(v.string()),
    name: v.string(),
    paymentSystem: PaymentSystemSchema,
    salesChannels: v.pipe(v.array(SalesChannelSchema), v.description('')),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type RuleByIdRequest = v.InferOutput<typeof RuleByIdRequestSchema>

export const SettleResponseSchema = v.pipe(
  v.object({
    cancelledValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    connectorRefundedValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    message: v.nullable(v.string()),
    processingDate: v.string(),
    refundedToken: v.nullable(v.string()),
    refundedValue: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    statusDetail: v.string(),
    token: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type SettleResponse = v.InferOutput<typeof SettleResponseSchema>

export const SettlementsSchema = v.pipe(
  v.object({ href: v.string() }),
  v.metadata({
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/settlements' }],
  }),
)

export type Settlements = v.InferOutput<typeof SettlementsSchema>

export const SettlethetransactionRequestSchema = v.pipe(
  v.object({
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ value: 100 }] }),
)

export type SettlethetransactionRequest = v.InferOutput<typeof SettlethetransactionRequestSchema>

export const StartTransactionResponseSchema = v.pipe(
  v.object({
    acceptHeader: v.nullable(v.string()),
    antifraudAffiliationId: v.nullable(v.string()),
    antifraudTid: v.nullable(v.string()),
    authorizationDate: v.nullable(v.string()),
    authorizationToken: v.nullable(v.string()),
    buyer: v.nullable(v.string()),
    cancelationDate: v.nullable(v.string()),
    cancelationToken: v.nullable(v.string()),
    cancellations: CancellationsSchema,
    channel: v.string(),
    commitmentDate: v.nullable(v.string()),
    commitmentToken: v.nullable(v.string()),
    fields: v.pipe(v.array(FieldSchema), v.description('')),
    id: v.string(),
    interactions: InteractionsSchema,
    ipAddress: v.nullable(v.string()),
    markedForRecurrence: v.boolean(),
    owner: v.string(),
    payments: PaymentsSchema,
    receiverUri: v.string(),
    referenceKey: v.string(),
    refundingDate: v.nullable(v.string()),
    refundingToken: v.nullable(v.string()),
    refunds: RefundsSchema,
    salesChannel: v.string(),
    settlements: SettlementsSchema,
    softDescriptor: v.nullable(v.string()),
    startDate: v.string(),
    status: v.string(),
    timeoutStatus: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalRefunds: v.number(),
    transactionId: v.string(),
    urn: v.nullable(v.string()),
    userAgent: v.nullable(v.string()),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
        interactions: {
          href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/interactions',
        },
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
  }),
)

export type StartTransactionResponse = v.InferOutput<typeof StartTransactionResponseSchema>

export const TransactionDetailsResponseSchema = v.pipe(
  v.object({
    acceptHeader: v.string(),
    antifraudAffiliationId: v.nullable(v.string()),
    antifraudTid: v.nullable(v.string()),
    authorizationDate: v.nullable(v.string()),
    authorizationToken: v.nullable(v.string()),
    buyer: v.nullable(v.string()),
    cancelationDate: v.nullable(v.string()),
    cancelationToken: v.nullable(v.string()),
    cancellations: CancellationsSchema,
    channel: v.string(),
    commitmentDate: v.nullable(v.string()),
    commitmentToken: v.nullable(v.string()),
    fields: v.pipe(v.array(Fields1Schema), v.description('')),
    id: v.string(),
    interactions: InteractionsSchema,
    ipAddress: v.string(),
    markedForRecurrence: v.boolean(),
    owner: v.string(),
    payments: PaymentsSchema,
    receiverUri: v.nullable(v.string()),
    referenceKey: v.string(),
    refundingDate: v.nullable(v.string()),
    refundingToken: v.nullable(v.string()),
    refunds: RefundsSchema,
    salesChannel: v.string(),
    settlements: SettlementsSchema,
    softDescriptor: v.nullable(v.string()),
    startDate: v.string(),
    status: v.string(),
    timeoutStatus: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalRefunds: v.number(),
    transactionId: v.string(),
    urn: v.nullable(v.string()),
    userAgent: v.string(),
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
        interactions: {
          href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/interactions',
        },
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
  }),
)

export type TransactionDetailsResponse = v.InferOutput<typeof TransactionDetailsResponseSchema>

export const TransactionSettlementDetailsSchema = v.pipe(
  v.object({
    actions: v.pipe(v.array(ActionSchema), v.description('')),
    requests: v.pipe(v.array(RequestSchema), v.description('')),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type TransactionSettlementDetails = v.InferOutput<typeof TransactionSettlementDetailsSchema>

export const UpdateAffiliationRequestSchema = v.pipe(
  v.object({
    configuration: v.pipe(v.array(ConfigurationSchema), v.description('')),
    id: v.string(),
    implementation: v.string(),
    isConfigured: v.boolean(),
    isdelivered: v.boolean(),
    name: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type UpdateAffiliationRequest = v.InferOutput<typeof UpdateAffiliationRequestSchema>

export const ValidRequestSchema = v.pipe(
  v.object({
    installments: v.pipe(v.array(InstallmentSchema), v.description('')),
    value: v.number(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type ValidRequest = v.InferOutput<typeof ValidRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiPubTransactionsTransactionIdPaymentsHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  query: v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['{{orderId}}'] })) }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.pipe(v.array(_2SendPaymentsPublicRequestSchema), v.description('')),
})

export const getApiPvtAffiliationsHandler = defineHandler({
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const postApiPvtAffiliationsHandler = defineHandler({
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: InsertAffiliationRequestSchema,
})

export const getApiPvtAffiliationsAffiliationIdHandler = defineHandler({
  param: v.object({
    affiliationId: v.pipe(
      v.string(),
      v.metadata({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
    ),
  }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const putApiPvtAffiliationsAffiliationIdHandler = defineHandler({
  param: v.object({
    affiliationId: v.pipe(
      v.string(),
      v.metadata({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
    ),
  }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: UpdateAffiliationRequestSchema,
})

export const getApiPvtInstallmentsHandler = defineHandler({
  query: v.object({
    'request.value': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [10] }),
    ),
    'request.salesChannel': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    'request.paymentDetails[0].id': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [2] }),
      ),
    ),
    'request.paymentDetails[0].value': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    'request.paymentDetails[0].bin': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [411111] }),
      ),
    ),
  }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getApiPvtMerchantsPaymentSystemsHandler = defineHandler({
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const getApiPvtRulesHandler = defineHandler({
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const postApiPvtRulesHandler = defineHandler({
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: InsertRuleRequestSchema,
})

export const getApiPvtRulesRuleIdHandler = defineHandler({
  param: v.object({ ruleId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const putApiPvtRulesRuleIdHandler = defineHandler({
  param: v.object({ ruleId: v.string() }),
  header: v.object({
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
  }),
  json: RuleByIdRequestSchema,
})

export const deleteApiPvtRulesRuleIdHandler = defineHandler({
  param: v.object({ ruleId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const postApiPvtTransactionsHandler = defineHandler({
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: _1CreateanewtransactionRequestSchema,
})

export const getApiPvtTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const postApiPvtTransactionsTransactionIdAdditionalDataHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Type of data that will be added to the transaction.'),
        ),
        value: v.pipe(v.string(), v.description('Data to be added to the transaction.')),
      }),
    ),
    v.description(''),
  ),
})

export const postApiPvtTransactionsTransactionIdAuthorizationRequestHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: _4DoauthorizationRequestSchema,
})

export const postApiPvtTransactionsTransactionIdCancellationRequestHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: CancelthetransactionRequestSchema,
})

export const postApiPvtTransactionsTransactionIdPaymentsHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: v.pipe(v.array(_2SendPaymentsWithSavedCreditCardRequestSchema), v.description('')),
})

export const getApiPvtTransactionsTransactionIdPaymentsPaymentIdHandler = defineHandler({
  param: v.object({ transactionId: v.string(), paymentId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
})

export const postApiPvtTransactionsTransactionIdRefundingRequestHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: RefundthetransactionRequestSchema,
})

export const postApiPvtTransactionsTransactionIdSettlementRequestHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  json: SettlethetransactionRequestSchema,
  response: SettleResponseSchema,
})

export const getApiPvtTransactionsTransactionIdSettlementsHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  header: v.object({
    'x-provider-api-appkey': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    ),
    'x-provider-api-apptoken': v.pipe(
      v.string(),
      v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    ),
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
  }),
  response: TransactionSettlementDetailsSchema,
})
