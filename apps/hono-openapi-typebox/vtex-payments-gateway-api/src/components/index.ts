import { Type, type Static } from 'typebox'

export const _1CreateanewtransactionRequestSchema = Type.Object(
  {
    channel: Type.String(),
    referenceId: Type.String(),
    salesChannel: Type.String(),
    urn: Type.Optional(Type.String()),
    value: Type.Integer(),
  },
  {
    ref: '1.CreateanewtransactionRequest',
    examples: [
      {
        channel: '{{accountName}}',
        referenceId: '1234567',
        salesChannel: '1',
        urn: '',
        value: 100,
      },
    ],
  },
)

export type _1CreateanewtransactionRequest = Static<typeof _1CreateanewtransactionRequestSchema>

export const FieldsSchema = Type.Object(
  {
    accountId: Type.String(),
    address: Type.Union([Type.String(), Type.Null()]),
    callbackUrl: Type.String(),
    cardNumber: Type.String(),
    document: Type.String(),
    dueDate: Type.String(),
    holderName: Type.String(),
    validationCode: Type.String(),
  },
  {
    ref: 'Fields',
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
  },
)

export type Fields = Static<typeof FieldsSchema>

export const TransactionSchema = Type.Object(
  { id: Type.String(), merchantName: Type.String() },
  { ref: 'Transaction', examples: [{ id: '{{transactionId}}', merchantName: '{{accountName}}' }] },
)

export type Transaction = Static<typeof TransactionSchema>

export const _2SendPaymentsPrivateRequestSchema = Type.Object(
  {
    currencyCode: Type.String(),
    fields: FieldsSchema,
    installments: Type.Integer(),
    installmentsInterestRate: Type.Integer(),
    installmentsValue: Type.Integer(),
    paymentSystem: Type.Integer(),
    referenceValue: Type.Integer(),
    transaction: TransactionSchema,
    value: Type.Integer(),
  },
  {
    ref: '2.SendPaymentsPrivateRequest',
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
  },
)

export type _2SendPaymentsPrivateRequest = Static<typeof _2SendPaymentsPrivateRequestSchema>

export const _2SendPaymentsPublicRequestSchema = Type.Object(
  {
    currencyCode: Type.String(),
    fields: FieldsSchema,
    installments: Type.Integer(),
    installmentsInterestRate: Type.Integer(),
    installmentsValue: Type.Integer(),
    paymentSystem: Type.Integer(),
    referenceValue: Type.Integer(),
    transaction: TransactionSchema,
    value: Type.Integer(),
  },
  {
    ref: '2.SendPaymentsPublicRequest',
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
  },
)

export type _2SendPaymentsPublicRequest = Static<typeof _2SendPaymentsPublicRequestSchema>

export const Fields3Schema = Type.Object(
  {
    accountId: Type.String(),
    address: Type.Union([Type.String(), Type.Null()]),
    callbackUrl: Type.String(),
    firstDigits: Type.String(),
    validationCode: Type.String(),
  },
  {
    ref: 'Fields3',
    examples: [
      {
        accountId: '44D964F2053642E888E3B23549937F87',
        address: null,
        callbackUrl: '',
        firstDigits: '411111',
        validationCode: '231',
      },
    ],
  },
)

export type Fields3 = Static<typeof Fields3Schema>

export const _2SendPaymentsWithSavedCreditCardRequestSchema = Type.Object(
  {
    currencyCode: Type.String(),
    fields: Fields3Schema,
    installments: Type.Integer(),
    installmentsInterestRate: Type.Integer(),
    installmentsValue: Type.Integer(),
    paymentSystem: Type.Integer(),
    referenceValue: Type.Integer(),
    transaction: TransactionSchema,
    value: Type.Integer(),
  },
  {
    ref: '2.SendPaymentsWithSavedCreditCardRequest',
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
  },
)

export type _2SendPaymentsWithSavedCreditCardRequest = Static<
  typeof _2SendPaymentsWithSavedCreditCardRequestSchema
>

export const _3SendAdditionalDataRequestSchema = Type.Object(
  { name: Type.String(), value: Type.String() },
  {
    ref: '3.SendAdditionalDataRequest',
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
  },
)

export type _3SendAdditionalDataRequest = Static<typeof _3SendAdditionalDataRequestSchema>

export const _4DoauthorizationRequestSchema = Type.Object(
  {
    prepareForRecurrency: Type.Boolean(),
    softDescriptor: Type.String(),
    transactionId: Type.String(),
  },
  {
    ref: '4.DoauthorizationRequest',
    examples: [
      {
        prepareForRecurrency: false,
        softDescriptor: '{{accountName}}',
        transactionId: '{{transactionId}}',
      },
    ],
  },
)

export type _4DoauthorizationRequest = Static<typeof _4DoauthorizationRequestSchema>

export const Payment1Schema = Type.Object(
  { href: Type.String() },
  {
    ref: 'Payment1',
    examples: [
      {
        href: '/api/pvt/transactions/074D48049B19403A930FA848C6BE4AF9/payments/87055E7199A446519EB07F1243D5B8BE',
      },
    ],
  },
)

export type Payment1 = Static<typeof Payment1Schema>

export const ActionSchema = Type.Object(
  {
    connectorResponse: Type.Union([Type.String(), Type.Null()]),
    date: Type.String(),
    payment: Payment1Schema,
    paymentId: Type.String(),
    type: Type.String(),
    value: Type.Integer(),
  },
  {
    ref: 'Action',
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
  },
)

export type Action = Static<typeof ActionSchema>

export const AntifraudSchema = Type.Object(
  {
    affiliationId: Type.Union([Type.String(), Type.Null()]),
    implementation: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'Antifraud', examples: [{ affiliationId: null, implementation: null }] },
)

export type Antifraud = Static<typeof AntifraudSchema>

export const Antifraud1Schema = Type.Object(
  { affiliationId: Type.String() },
  { ref: 'Antifraud1', examples: [{ affiliationId: 'f952588c-8b41-41cc-a06f-c0f48f7320ef' }] },
)

export type Antifraud1 = Static<typeof Antifraud1Schema>

export const CancellationsSchema = Type.Object(
  { href: Type.String() },
  {
    ref: 'Cancellations',
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/cancellations' }],
  },
)

export type Cancellations = Static<typeof CancellationsSchema>

export const CancelthetransactionRequestSchema = Type.Optional(
  Type.Object(
    {
      minicart: Type.Optional(
        Type.Object(
          {
            freight: Type.Optional(Type.Integer()),
            items: Type.Optional(Type.Array(Type.Any())),
            tax: Type.Optional(Type.Integer()),
          },
          {
            description:
              'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
            default: {},
          },
        ),
      ),
      value: Type.Integer({ description: 'Value of the purchase.' }),
    },
    {
      ref: 'CancelthetransactionRequest',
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
)

export type CancelthetransactionRequest = Static<typeof CancelthetransactionRequestSchema>

export const ConfigurationSchema = Type.Object(
  { name: Type.String(), value: Type.String() },
  {
    ref: 'Configuration',
    examples: [
      { name: 'HowTo', value: 'https://developercielo.github.io/Habilitacao-meios-de-pagamento/' },
    ],
  },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const ConnectorSchema = Type.Object(
  { affiliationId: Type.String(), implementation: Type.String() },
  {
    ref: 'Connector',
    examples: [
      {
        affiliationId: 'e046d326-5421-45ab-95ae-f13d37f260b5',
        implementation: 'Vtex.PaymentGateway.Connectors.PromissoryConnector',
      },
    ],
  },
)

export type Connector = Static<typeof ConnectorSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String(),
    exception: Type.Union([Type.String(), Type.Null()]),
    message: Type.String(),
  },
  {
    ref: 'Error',
    examples: [{ code: '1', exception: null, message: 'Value must be greater than Zero' }],
  },
)

export type Error = Static<typeof ErrorSchema>

export const FieldSchema = Type.Object(
  { name: Type.String(), value: Type.String() },
  { ref: 'Field', examples: [{ name: 'owner', value: 'vtexappkey-appvtex' }] },
)

export type Field = Static<typeof FieldSchema>

export const Fields1Schema = Type.Object(
  { name: Type.String(), value: Type.String() },
  {
    ref: 'Fields1',
    examples: [{ name: 'affiliationId', value: 'c4016e3b-9ed9-4735-98dc-f803c93c5e5c' }],
  },
)

export type Fields1 = Static<typeof Fields1Schema>

export const InsertAffiliationRequestSchema = Type.Object(
  {
    configuration: Type.Array(ConfigurationSchema, { description: '' }),
    implementation: Type.String(),
    isConfigured: Type.Boolean(),
    isdelivered: Type.Boolean(),
    name: Type.String(),
  },
  {
    ref: 'InsertAffiliationRequest',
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
  },
)

export type InsertAffiliationRequest = Static<typeof InsertAffiliationRequestSchema>

export const IssuerSchema = Type.Object(
  { name: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'Issuer', examples: [{ name: null }] },
)

export type Issuer = Static<typeof IssuerSchema>

export const PaymentSystemSchema = Type.Object(
  {
    id: Type.Integer(),
    implementation: Type.Union([Type.String(), Type.Null()]),
    name: Type.String(),
  },
  { ref: 'PaymentSystem', examples: [{ id: 47, implementation: null, name: 'Cash' }] },
)

export type PaymentSystem = Static<typeof PaymentSystemSchema>

export const SalesChannelSchema = Type.Object(
  { id: Type.String() },
  { ref: 'SalesChannel', examples: [{ id: ':ALL:' }] },
)

export type SalesChannel = Static<typeof SalesChannelSchema>

export const InsertRuleRequestSchema = Type.Object(
  {
    antifraud: AntifraudSchema,
    beginDate: Type.Union([Type.String(), Type.Null()]),
    condition: Type.Union([Type.String(), Type.Null()]),
    connector: ConnectorSchema,
    country: Type.Union([Type.String(), Type.Null()]),
    dateIntervals: Type.Union([Type.String(), Type.Null()]),
    enabled: Type.Boolean(),
    endDate: Type.Union([Type.String(), Type.Null()]),
    installmentOptions: Type.Union([Type.String(), Type.Null()]),
    installmentsService: Type.Union([Type.String(), Type.Null()]),
    isDefault: Type.Boolean(),
    isSelfAuthorized: Type.Union([Type.String(), Type.Null()]),
    issuer: IssuerSchema,
    multiMerchantList: Type.Union([Type.String(), Type.Null()]),
    name: Type.String(),
    paymentSystem: PaymentSystemSchema,
    requiresAuthentication: Type.Union([Type.String(), Type.Null()]),
    salesChannels: Type.Array(SalesChannelSchema, { description: '' }),
  },
  {
    ref: 'InsertRuleRequest',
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
  },
)

export type InsertRuleRequest = Static<typeof InsertRuleRequestSchema>

export const OptionSchema = Type.Object(
  { interestRate: Type.Number(), quantity: Type.Integer(), value: Type.Number() },
  { ref: 'Option', examples: [{ interestRate: 0, quantity: 1, value: 10 }] },
)

export type Option = Static<typeof OptionSchema>

export const SelfSchema = Type.Object(
  { href: Type.String() },
  { ref: 'Self', examples: [{ href: '/api/pvt/payment-systems/2' }] },
)

export type Self = Static<typeof SelfSchema>

export const PaymentSchema = Type.Object(
  {
    bin: Type.Union([Type.String(), Type.Null()]),
    id: Type.Integer(),
    isDefault: Type.Boolean(),
    name: Type.Union([Type.String(), Type.Null()]),
    self: SelfSchema,
    value: Type.Number(),
  },
  {
    ref: 'Payment',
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
  },
)

export type Payment = Static<typeof PaymentSchema>

export const InstallmentSchema = Type.Object(
  { options: Type.Array(OptionSchema, { description: '' }), payment: PaymentSchema },
  {
    ref: 'Installment',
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
  },
)

export type Installment = Static<typeof InstallmentSchema>

export const InstallmentOptionsSchema = Type.Object(
  { interestRateMethod: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'InstallmentOptions', examples: [{ interestRateMethod: null }] },
)

export type InstallmentOptions = Static<typeof InstallmentOptionsSchema>

export const InteractionsSchema = Type.Object(
  { href: Type.String() },
  {
    ref: 'Interactions',
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/interactions' }],
  },
)

export type Interactions = Static<typeof InteractionsSchema>

export const InvalidRequestValueSchema = Type.Object(
  { error: ErrorSchema },
  {
    ref: 'InvalidRequestValue',
    examples: [
      { error: { code: '1', exception: null, message: 'Value must be greater than Zero' } },
    ],
  },
)

export type InvalidRequestValue = Static<typeof InvalidRequestValueSchema>

export const PaymentDetailsResponseSchema = Type.Object(
  {
    ConnectorResponses: Type.Union([Type.String(), Type.Null()]),
    ShowConnectorResponses: Type.Boolean(),
    allowInstallments: Type.Boolean(),
    allowIssuer: Type.Boolean(),
    allowNotification: Type.Boolean(),
    connector: Type.String(),
    connectorResponse: Type.Union([Type.String(), Type.Null()]),
    currencyCode: Type.Union([Type.String(), Type.Null()]),
    description: Type.Union([Type.String(), Type.Null()]),
    fields: Type.Array(Fields1Schema, { description: '' }),
    group: Type.String(),
    id: Type.String(),
    installments: Type.Integer(),
    installmentsInterestRate: Type.Integer(),
    installmentsValue: Type.Integer(),
    isAvailable: Type.Boolean(),
    isCustom: Type.Boolean(),
    merchantName: Type.Union([Type.String(), Type.Null()]),
    paymentSystem: Type.Integer(),
    paymentSystemName: Type.String(),
    provider: Type.Union([Type.String(), Type.Null()]),
    referenceValue: Type.Integer(),
    returnCode: Type.Union([Type.String(), Type.Null()]),
    returnMessage: Type.Union([Type.String(), Type.Null()]),
    self: SelfSchema,
    sheets: Type.Union([Type.String(), Type.Null()]),
    status: Type.String(),
    tid: Type.Union([Type.String(), Type.Null()]),
    value: Type.Integer(),
  },
  {
    ref: 'PaymentDetailsResponse',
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
  },
)

export type PaymentDetailsResponse = Static<typeof PaymentDetailsResponseSchema>

export const RuleSchema = Type.Object(
  {
    antifraudImplementation: Type.Union([Type.String(), Type.Null()]),
    connectorImplementation: Type.String(),
    id: Type.String(),
  },
  {
    ref: 'Rule',
    examples: [
      {
        antifraudImplementation: null,
        connectorImplementation: 'Vtex.PaymentGateway.Connectors.PayPalPlusConnector',
        id: '2d062b92-f247-4935-a237-8e309e2b4422',
      },
    ],
  },
)

export type Rule = Static<typeof RuleSchema>

export const ValidatorSchema = Type.Object(
  {
    cardCodeMask: Type.Union([Type.String(), Type.Null()]),
    cardCodeRegex: Type.Union([Type.String(), Type.Null()]),
    mask: Type.Union([Type.String(), Type.Null()]),
    regex: Type.Union([Type.String(), Type.Null()]),
    useBillingAddress: Type.Boolean(),
    useCardHolderName: Type.Boolean(),
    useCvv: Type.Boolean(),
    useExpirationDate: Type.Boolean(),
    validCardLengths: Type.Union([Type.String(), Type.Null()]),
    weights: Type.Union([Type.Array(Type.Integer(), { description: '' }), Type.Null()]),
  },
  {
    ref: 'Validator',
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
  },
)

export type Validator = Static<typeof ValidatorSchema>

export const PaymentSystemsResponseSchema = Type.Object(
  {
    affiliationId: Type.Union([Type.String(), Type.Null()]),
    allowCommercialCondition: Type.Boolean(),
    allowCommercialPolicy: Type.Boolean(),
    allowCountry: Type.Boolean(),
    allowInstallments: Type.Boolean(),
    allowIssuer: Type.Boolean(),
    allowMultiple: Type.Boolean(),
    allowNotification: Type.Boolean(),
    allowPeriod: Type.Boolean(),
    antifraudConnectorImplementation: Type.Union([Type.String(), Type.Null()]),
    connectorId: Type.Integer(),
    connectorImplementation: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    dueDate: Type.String(),
    fields: Type.Union([Type.String(), Type.Null()]),
    groupName: Type.String(),
    id: Type.Integer(),
    implementation: Type.String(),
    isAvailable: Type.Boolean(),
    isCustom: Type.Boolean(),
    isSelfAuthorized: Type.Boolean(),
    name: Type.String(),
    requiresDocument: Type.Boolean(),
    requiresPhone: Type.Boolean(),
    rules: Type.Array(RuleSchema, { description: '' }),
    validator: ValidatorSchema,
  },
  {
    ref: 'PaymentSystemsResponse',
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
  },
)

export type PaymentSystemsResponse = Static<typeof PaymentSystemsResponseSchema>

export const PaymentsSchema = Type.Object(
  { href: Type.String() },
  {
    ref: 'Payments',
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/payments' }],
  },
)

export type Payments = Static<typeof PaymentsSchema>

export const PaymentsByTransactionResponseSchema = Type.Object(
  {
    ConnectorResponses: Type.Union([Type.String(), Type.Null()]),
    ShowConnectorResponses: Type.Boolean(),
    allowInstallments: Type.Boolean(),
    allowIssuer: Type.Boolean(),
    allowNotification: Type.Boolean(),
    connector: Type.String(),
    connectorResponse: Type.Union([Type.String(), Type.Null()]),
    currencyCode: Type.Union([Type.String(), Type.Null()]),
    description: Type.Union([Type.String(), Type.Null()]),
    fields: Type.Array(Fields1Schema, { description: '' }),
    group: Type.String(),
    id: Type.String(),
    installments: Type.Integer(),
    installmentsInterestRate: Type.Integer(),
    installmentsValue: Type.Integer(),
    isAvailable: Type.Boolean(),
    isCustom: Type.Boolean(),
    merchantName: Type.Union([Type.String(), Type.Null()]),
    paymentSystem: Type.Integer(),
    paymentSystemName: Type.String(),
    provider: Type.Union([Type.String(), Type.Null()]),
    referenceValue: Type.Integer(),
    returnCode: Type.Union([Type.String(), Type.Null()]),
    returnMessage: Type.Union([Type.String(), Type.Null()]),
    self: SelfSchema,
    sheets: Type.Union([Type.String(), Type.Null()]),
    status: Type.String(),
    tid: Type.Union([Type.String(), Type.Null()]),
    value: Type.Integer(),
  },
  {
    ref: 'PaymentsByTransactionResponse',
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
  },
)

export type PaymentsByTransactionResponse = Static<typeof PaymentsByTransactionResponseSchema>

export const ReceivePaymentsResponseSchema = Type.Object(
  {
    ConnectorResponses: Type.Union([Type.String(), Type.Null()]),
    ShowConnectorResponses: Type.Boolean(),
    allowInstallments: Type.Boolean(),
    allowIssuer: Type.Boolean(),
    allowNotification: Type.Boolean(),
    connector: Type.String(),
    connectorResponse: Type.Union([Type.String(), Type.Null()]),
    currencyCode: Type.Union([Type.String(), Type.Null()]),
    description: Type.Union([Type.String(), Type.Null()]),
    fields: Type.Array(Fields1Schema, { description: '' }),
    group: Type.String(),
    id: Type.String(),
    installments: Type.Integer(),
    installmentsInterestRate: Type.Integer(),
    installmentsValue: Type.Integer(),
    isAvailable: Type.Boolean(),
    isCustom: Type.Boolean(),
    merchantName: Type.Union([Type.String(), Type.Null()]),
    paymentSystem: Type.Integer(),
    paymentSystemName: Type.String(),
    provider: Type.Union([Type.String(), Type.Null()]),
    referenceValue: Type.Integer(),
    returnCode: Type.Union([Type.String(), Type.Null()]),
    returnMessage: Type.Union([Type.String(), Type.Null()]),
    self: SelfSchema,
    sheets: Type.Union([Type.String(), Type.Null()]),
    status: Type.String(),
    tid: Type.Union([Type.String(), Type.Null()]),
    value: Type.Integer(),
  },
  {
    ref: 'ReceivePaymentsResponse',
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
  },
)

export type ReceivePaymentsResponse = Static<typeof ReceivePaymentsResponseSchema>

export const RefundsSchema = Type.Object(
  { href: Type.String() },
  {
    ref: 'Refunds',
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/refunds' }],
  },
)

export type Refunds = Static<typeof RefundsSchema>

export const RefundthetransactionRequestSchema = Type.Optional(
  Type.Object(
    {
      minicart: Type.Optional(
        Type.Object(
          {
            freight: Type.Optional(Type.Integer()),
            items: Type.Optional(Type.Array(Type.Any())),
            tax: Type.Optional(Type.Integer()),
          },
          {
            description:
              'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
            default: {},
          },
        ),
      ),
      value: Type.Integer({ description: 'Value of the purchase.' }),
    },
    {
      ref: 'RefundthetransactionRequest',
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
)

export type RefundthetransactionRequest = Static<typeof RefundthetransactionRequestSchema>

export const RequestSchema = Type.Object(
  { date: Type.String(), id: Type.String(), value: Type.Integer() },
  {
    ref: 'Request',
    examples: [
      { date: '2018-06-05T13:08:22', id: 'AFB933448FFD4867BF82BCC7026A082C', value: 4499000 },
    ],
  },
)

export type Request = Static<typeof RequestSchema>

export const RuleByIdRequestSchema = Type.Object(
  {
    antifraud: Antifraud1Schema,
    beginDate: Type.String(),
    condition: Type.Union([Type.String(), Type.Null()]),
    connector: ConnectorSchema,
    country: Type.Union([Type.String(), Type.Null()]),
    dateIntervals: Type.Union([Type.String(), Type.Null()]),
    enabled: Type.Boolean(),
    endDate: Type.String(),
    id: Type.String(),
    installmentOptions: InstallmentOptionsSchema,
    isDefault: Type.Union([Type.String(), Type.Null()]),
    isSelfAuthorized: Type.Union([Type.String(), Type.Null()]),
    issuer: IssuerSchema,
    multiMerchantList: Type.Union([Type.String(), Type.Null()]),
    name: Type.String(),
    paymentSystem: PaymentSystemSchema,
    salesChannels: Type.Array(SalesChannelSchema, { description: '' }),
  },
  {
    ref: 'RuleByIdRequest',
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
  },
)

export type RuleByIdRequest = Static<typeof RuleByIdRequestSchema>

export const SettleResponseSchema = Type.Object(
  {
    cancelledValue: Type.Integer(),
    connectorRefundedValue: Type.Integer(),
    message: Type.Union([Type.String(), Type.Null()]),
    processingDate: Type.String(),
    refundedToken: Type.Union([Type.String(), Type.Null()]),
    refundedValue: Type.Integer(),
    status: Type.Integer(),
    statusDetail: Type.String(),
    token: Type.String(),
  },
  {
    ref: 'SettleResponse',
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
  },
)

export type SettleResponse = Static<typeof SettleResponseSchema>

export const SettlementsSchema = Type.Object(
  { href: Type.String() },
  {
    ref: 'Settlements',
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/settlements' }],
  },
)

export type Settlements = Static<typeof SettlementsSchema>

export const SettlethetransactionRequestSchema = Type.Object(
  { value: Type.Integer() },
  { ref: 'SettlethetransactionRequest', examples: [{ value: 100 }] },
)

export type SettlethetransactionRequest = Static<typeof SettlethetransactionRequestSchema>

export const StartTransactionResponseSchema = Type.Object(
  {
    acceptHeader: Type.Union([Type.String(), Type.Null()]),
    antifraudAffiliationId: Type.Union([Type.String(), Type.Null()]),
    antifraudTid: Type.Union([Type.String(), Type.Null()]),
    authorizationDate: Type.Union([Type.String(), Type.Null()]),
    authorizationToken: Type.Union([Type.String(), Type.Null()]),
    buyer: Type.Union([Type.String(), Type.Null()]),
    cancelationDate: Type.Union([Type.String(), Type.Null()]),
    cancelationToken: Type.Union([Type.String(), Type.Null()]),
    cancellations: CancellationsSchema,
    channel: Type.String(),
    commitmentDate: Type.Union([Type.String(), Type.Null()]),
    commitmentToken: Type.Union([Type.String(), Type.Null()]),
    fields: Type.Array(FieldSchema, { description: '' }),
    id: Type.String(),
    interactions: InteractionsSchema,
    ipAddress: Type.Union([Type.String(), Type.Null()]),
    markedForRecurrence: Type.Boolean(),
    owner: Type.String(),
    payments: PaymentsSchema,
    receiverUri: Type.String(),
    referenceKey: Type.String(),
    refundingDate: Type.Union([Type.String(), Type.Null()]),
    refundingToken: Type.Union([Type.String(), Type.Null()]),
    refunds: RefundsSchema,
    salesChannel: Type.String(),
    settlements: SettlementsSchema,
    softDescriptor: Type.Union([Type.String(), Type.Null()]),
    startDate: Type.String(),
    status: Type.String(),
    timeoutStatus: Type.Integer(),
    totalRefunds: Type.Number(),
    transactionId: Type.String(),
    urn: Type.Union([Type.String(), Type.Null()]),
    userAgent: Type.Union([Type.String(), Type.Null()]),
    value: Type.Integer(),
  },
  {
    ref: 'StartTransactionResponse',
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
  },
)

export type StartTransactionResponse = Static<typeof StartTransactionResponseSchema>

export const TransactionDetailsResponseSchema = Type.Object(
  {
    acceptHeader: Type.String(),
    antifraudAffiliationId: Type.Union([Type.String(), Type.Null()]),
    antifraudTid: Type.Union([Type.String(), Type.Null()]),
    authorizationDate: Type.Union([Type.String(), Type.Null()]),
    authorizationToken: Type.Union([Type.String(), Type.Null()]),
    buyer: Type.Union([Type.String(), Type.Null()]),
    cancelationDate: Type.Union([Type.String(), Type.Null()]),
    cancelationToken: Type.Union([Type.String(), Type.Null()]),
    cancellations: CancellationsSchema,
    channel: Type.String(),
    commitmentDate: Type.Union([Type.String(), Type.Null()]),
    commitmentToken: Type.Union([Type.String(), Type.Null()]),
    fields: Type.Array(Fields1Schema, { description: '' }),
    id: Type.String(),
    interactions: InteractionsSchema,
    ipAddress: Type.String(),
    markedForRecurrence: Type.Boolean(),
    owner: Type.String(),
    payments: PaymentsSchema,
    receiverUri: Type.Union([Type.String(), Type.Null()]),
    referenceKey: Type.String(),
    refundingDate: Type.Union([Type.String(), Type.Null()]),
    refundingToken: Type.Union([Type.String(), Type.Null()]),
    refunds: RefundsSchema,
    salesChannel: Type.String(),
    settlements: SettlementsSchema,
    softDescriptor: Type.Union([Type.String(), Type.Null()]),
    startDate: Type.String(),
    status: Type.String(),
    timeoutStatus: Type.Integer(),
    totalRefunds: Type.Number(),
    transactionId: Type.String(),
    urn: Type.Union([Type.String(), Type.Null()]),
    userAgent: Type.String(),
    value: Type.Integer(),
  },
  {
    ref: 'TransactionDetailsResponse',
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
  },
)

export type TransactionDetailsResponse = Static<typeof TransactionDetailsResponseSchema>

export const TransactionSettlementDetailsSchema = Type.Object(
  {
    actions: Type.Array(ActionSchema, { description: '' }),
    requests: Type.Array(RequestSchema, { description: '' }),
  },
  {
    ref: 'TransactionSettlementDetails',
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
  },
)

export type TransactionSettlementDetails = Static<typeof TransactionSettlementDetailsSchema>

export const UpdateAffiliationRequestSchema = Type.Object(
  {
    configuration: Type.Array(ConfigurationSchema, { description: '' }),
    id: Type.String(),
    implementation: Type.String(),
    isConfigured: Type.Boolean(),
    isdelivered: Type.Boolean(),
    name: Type.String(),
  },
  {
    ref: 'UpdateAffiliationRequest',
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
  },
)

export type UpdateAffiliationRequest = Static<typeof UpdateAffiliationRequestSchema>

export const ValidRequestSchema = Type.Object(
  { installments: Type.Array(InstallmentSchema, { description: '' }), value: Type.Number() },
  {
    ref: 'ValidRequest',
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
  },
)

export type ValidRequest = Static<typeof ValidRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
