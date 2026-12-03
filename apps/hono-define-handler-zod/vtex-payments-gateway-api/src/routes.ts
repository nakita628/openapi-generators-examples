import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const _1CreateanewtransactionRequestSchema = z
  .object({
    channel: z.string(),
    referenceId: z.string(),
    salesChannel: z.string(),
    urn: z.string().exactOptional(),
    value: z.int32(),
  })
  .meta({
    examples: [
      {
        channel: '{{accountName}}',
        referenceId: '1234567',
        salesChannel: '1',
        urn: '',
        value: 100,
      },
    ],
  })

export type _1CreateanewtransactionRequest = z.infer<typeof _1CreateanewtransactionRequestSchema>

export const FieldsSchema = z
  .object({
    accountId: z.string(),
    address: z.string().nullable(),
    callbackUrl: z.string(),
    cardNumber: z.string(),
    document: z.string(),
    dueDate: z.string(),
    holderName: z.string(),
    validationCode: z.string(),
  })
  .meta({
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
  })

export type Fields = z.infer<typeof FieldsSchema>

export const TransactionSchema = z
  .object({ id: z.string(), merchantName: z.string() })
  .meta({ examples: [{ id: '{{transactionId}}', merchantName: '{{accountName}}' }] })

export type Transaction = z.infer<typeof TransactionSchema>

export const _2SendPaymentsPrivateRequestSchema = z
  .object({
    currencyCode: z.string(),
    fields: FieldsSchema,
    installments: z.int32(),
    installmentsInterestRate: z.int32(),
    installmentsValue: z.int32(),
    paymentSystem: z.int32(),
    referenceValue: z.int32(),
    transaction: TransactionSchema,
    value: z.int32(),
  })
  .meta({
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
  })

export type _2SendPaymentsPrivateRequest = z.infer<typeof _2SendPaymentsPrivateRequestSchema>

export const _2SendPaymentsPublicRequestSchema = z
  .object({
    currencyCode: z.string(),
    fields: FieldsSchema,
    installments: z.int32(),
    installmentsInterestRate: z.int32(),
    installmentsValue: z.int32(),
    paymentSystem: z.int32(),
    referenceValue: z.int32(),
    transaction: TransactionSchema,
    value: z.int32(),
  })
  .meta({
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
  })

export type _2SendPaymentsPublicRequest = z.infer<typeof _2SendPaymentsPublicRequestSchema>

export const Fields3Schema = z
  .object({
    accountId: z.string(),
    address: z.string().nullable(),
    callbackUrl: z.string(),
    firstDigits: z.string(),
    validationCode: z.string(),
  })
  .meta({
    examples: [
      {
        accountId: '44D964F2053642E888E3B23549937F87',
        address: null,
        callbackUrl: '',
        firstDigits: '411111',
        validationCode: '231',
      },
    ],
  })

export type Fields3 = z.infer<typeof Fields3Schema>

export const _2SendPaymentsWithSavedCreditCardRequestSchema = z
  .object({
    currencyCode: z.string(),
    fields: Fields3Schema,
    installments: z.int32(),
    installmentsInterestRate: z.int32(),
    installmentsValue: z.int32(),
    paymentSystem: z.int32(),
    referenceValue: z.int32(),
    transaction: TransactionSchema,
    value: z.int32(),
  })
  .meta({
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
  })

export type _2SendPaymentsWithSavedCreditCardRequest = z.infer<
  typeof _2SendPaymentsWithSavedCreditCardRequestSchema
>

export const _3SendAdditionalDataRequestSchema = z
  .object({ name: z.string(), value: z.string() })
  .meta({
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
  })

export type _3SendAdditionalDataRequest = z.infer<typeof _3SendAdditionalDataRequestSchema>

export const _4DoauthorizationRequestSchema = z
  .object({
    prepareForRecurrency: z.boolean(),
    softDescriptor: z.string(),
    transactionId: z.string(),
  })
  .meta({
    examples: [
      {
        prepareForRecurrency: false,
        softDescriptor: '{{accountName}}',
        transactionId: '{{transactionId}}',
      },
    ],
  })

export type _4DoauthorizationRequest = z.infer<typeof _4DoauthorizationRequestSchema>

export const Payment1Schema = z
  .object({ href: z.string() })
  .meta({
    examples: [
      {
        href: '/api/pvt/transactions/074D48049B19403A930FA848C6BE4AF9/payments/87055E7199A446519EB07F1243D5B8BE',
      },
    ],
  })

export type Payment1 = z.infer<typeof Payment1Schema>

export const ActionSchema = z
  .object({
    connectorResponse: z.string().nullable(),
    date: z.string(),
    payment: Payment1Schema,
    paymentId: z.string(),
    type: z.string(),
    value: z.int32(),
  })
  .meta({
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
  })

export type Action = z.infer<typeof ActionSchema>

export const AntifraudSchema = z
  .object({ affiliationId: z.string().nullable(), implementation: z.string().nullable() })
  .meta({ examples: [{ affiliationId: null, implementation: null }] })

export type Antifraud = z.infer<typeof AntifraudSchema>

export const Antifraud1Schema = z
  .object({ affiliationId: z.string() })
  .meta({ examples: [{ affiliationId: 'f952588c-8b41-41cc-a06f-c0f48f7320ef' }] })

export type Antifraud1 = z.infer<typeof Antifraud1Schema>

export const CancellationsSchema = z
  .object({ href: z.string() })
  .meta({
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/cancellations' }],
  })

export type Cancellations = z.infer<typeof CancellationsSchema>

export const CancelthetransactionRequestSchema = z
  .object({
    minicart: z
      .object({
        freight: z.int32().exactOptional(),
        items: z.array(z.any()).exactOptional(),
        tax: z.int32().exactOptional(),
      })
      .default({})
      .meta({
        description:
          'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
      })
      .exactOptional(),
    value: z.int32().meta({ description: 'Value of the purchase.' }),
  })
  .default({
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
  })

export type CancelthetransactionRequest = z.infer<typeof CancelthetransactionRequestSchema>

export const ConfigurationSchema = z
  .object({ name: z.string(), value: z.string() })
  .meta({
    examples: [
      { name: 'HowTo', value: 'https://developercielo.github.io/Habilitacao-meios-de-pagamento/' },
    ],
  })

export type Configuration = z.infer<typeof ConfigurationSchema>

export const ConnectorSchema = z
  .object({ affiliationId: z.string(), implementation: z.string() })
  .meta({
    examples: [
      {
        affiliationId: 'e046d326-5421-45ab-95ae-f13d37f260b5',
        implementation: 'Vtex.PaymentGateway.Connectors.PromissoryConnector',
      },
    ],
  })

export type Connector = z.infer<typeof ConnectorSchema>

export const ErrorSchema = z
  .object({ code: z.string(), exception: z.string().nullable(), message: z.string() })
  .meta({ examples: [{ code: '1', exception: null, message: 'Value must be greater than Zero' }] })

export type Error = z.infer<typeof ErrorSchema>

export const FieldSchema = z
  .object({ name: z.string(), value: z.string() })
  .meta({ examples: [{ name: 'owner', value: 'vtexappkey-appvtex' }] })

export type Field = z.infer<typeof FieldSchema>

export const Fields1Schema = z
  .object({ name: z.string(), value: z.string() })
  .meta({ examples: [{ name: 'affiliationId', value: 'c4016e3b-9ed9-4735-98dc-f803c93c5e5c' }] })

export type Fields1 = z.infer<typeof Fields1Schema>

export const InsertAffiliationRequestSchema = z
  .object({
    configuration: z.array(ConfigurationSchema).meta({ description: '' }),
    implementation: z.string(),
    isConfigured: z.boolean(),
    isdelivered: z.boolean(),
    name: z.string(),
  })
  .meta({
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
  })

export type InsertAffiliationRequest = z.infer<typeof InsertAffiliationRequestSchema>

export const IssuerSchema = z
  .object({ name: z.string().nullable() })
  .meta({ examples: [{ name: null }] })

export type Issuer = z.infer<typeof IssuerSchema>

export const PaymentSystemSchema = z
  .object({ id: z.int32(), implementation: z.string().nullable(), name: z.string() })
  .meta({ examples: [{ id: 47, implementation: null, name: 'Cash' }] })

export type PaymentSystem = z.infer<typeof PaymentSystemSchema>

export const SalesChannelSchema = z.object({ id: z.string() }).meta({ examples: [{ id: ':ALL:' }] })

export type SalesChannel = z.infer<typeof SalesChannelSchema>

export const InsertRuleRequestSchema = z
  .object({
    antifraud: AntifraudSchema,
    beginDate: z.string().nullable(),
    condition: z.string().nullable(),
    connector: ConnectorSchema,
    country: z.string().nullable(),
    dateIntervals: z.string().nullable(),
    enabled: z.boolean(),
    endDate: z.string().nullable(),
    installmentOptions: z.string().nullable(),
    installmentsService: z.string().nullable(),
    isDefault: z.boolean(),
    isSelfAuthorized: z.string().nullable(),
    issuer: IssuerSchema,
    multiMerchantList: z.string().nullable(),
    name: z.string(),
    paymentSystem: PaymentSystemSchema,
    requiresAuthentication: z.string().nullable(),
    salesChannels: z.array(SalesChannelSchema).meta({ description: '' }),
  })
  .meta({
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
  })

export type InsertRuleRequest = z.infer<typeof InsertRuleRequestSchema>

export const OptionSchema = z
  .object({ interestRate: z.number(), quantity: z.int32(), value: z.number() })
  .meta({ examples: [{ interestRate: 0, quantity: 1, value: 10 }] })

export type Option = z.infer<typeof OptionSchema>

export const SelfSchema = z
  .object({ href: z.string() })
  .meta({ examples: [{ href: '/api/pvt/payment-systems/2' }] })

export type Self = z.infer<typeof SelfSchema>

export const PaymentSchema = z
  .object({
    bin: z.string().nullable(),
    id: z.int32(),
    isDefault: z.boolean(),
    name: z.string().nullable(),
    self: SelfSchema,
    value: z.number(),
  })
  .meta({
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
  })

export type Payment = z.infer<typeof PaymentSchema>

export const InstallmentSchema = z
  .object({ options: z.array(OptionSchema).meta({ description: '' }), payment: PaymentSchema })
  .meta({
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
  })

export type Installment = z.infer<typeof InstallmentSchema>

export const InstallmentOptionsSchema = z
  .object({ interestRateMethod: z.string().nullable() })
  .meta({ examples: [{ interestRateMethod: null }] })

export type InstallmentOptions = z.infer<typeof InstallmentOptionsSchema>

export const InteractionsSchema = z
  .object({ href: z.string() })
  .meta({
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/interactions' }],
  })

export type Interactions = z.infer<typeof InteractionsSchema>

export const InvalidRequestValueSchema = z
  .object({ error: ErrorSchema })
  .meta({
    examples: [
      { error: { code: '1', exception: null, message: 'Value must be greater than Zero' } },
    ],
  })

export type InvalidRequestValue = z.infer<typeof InvalidRequestValueSchema>

export const PaymentDetailsResponseSchema = z
  .object({
    ConnectorResponses: z.string().nullable(),
    ShowConnectorResponses: z.boolean(),
    allowInstallments: z.boolean(),
    allowIssuer: z.boolean(),
    allowNotification: z.boolean(),
    connector: z.string(),
    connectorResponse: z.string().nullable(),
    currencyCode: z.string().nullable(),
    description: z.string().nullable(),
    fields: z.array(Fields1Schema).meta({ description: '' }),
    group: z.string(),
    id: z.string(),
    installments: z.int32(),
    installmentsInterestRate: z.int32(),
    installmentsValue: z.int32(),
    isAvailable: z.boolean(),
    isCustom: z.boolean(),
    merchantName: z.string().nullable(),
    paymentSystem: z.int32(),
    paymentSystemName: z.string(),
    provider: z.string().nullable(),
    referenceValue: z.int32(),
    returnCode: z.string().nullable(),
    returnMessage: z.string().nullable(),
    self: SelfSchema,
    sheets: z.string().nullable(),
    status: z.string(),
    tid: z.string().nullable(),
    value: z.int32(),
  })
  .meta({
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
  })

export type PaymentDetailsResponse = z.infer<typeof PaymentDetailsResponseSchema>

export const RuleSchema = z
  .object({
    antifraudImplementation: z.string().nullable(),
    connectorImplementation: z.string(),
    id: z.string(),
  })
  .meta({
    examples: [
      {
        antifraudImplementation: null,
        connectorImplementation: 'Vtex.PaymentGateway.Connectors.PayPalPlusConnector',
        id: '2d062b92-f247-4935-a237-8e309e2b4422',
      },
    ],
  })

export type Rule = z.infer<typeof RuleSchema>

export const ValidatorSchema = z
  .object({
    cardCodeMask: z.string().nullable(),
    cardCodeRegex: z.string().nullable(),
    mask: z.string().nullable(),
    regex: z.string().nullable(),
    useBillingAddress: z.boolean(),
    useCardHolderName: z.boolean(),
    useCvv: z.boolean(),
    useExpirationDate: z.boolean(),
    validCardLengths: z.string().nullable(),
    weights: z.array(z.int32()).nullable().meta({ description: '' }),
  })
  .meta({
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
  })

export type Validator = z.infer<typeof ValidatorSchema>

export const PaymentSystemsResponseSchema = z
  .object({
    affiliationId: z.string().nullable(),
    allowCommercialCondition: z.boolean(),
    allowCommercialPolicy: z.boolean(),
    allowCountry: z.boolean(),
    allowInstallments: z.boolean(),
    allowIssuer: z.boolean(),
    allowMultiple: z.boolean(),
    allowNotification: z.boolean(),
    allowPeriod: z.boolean(),
    antifraudConnectorImplementation: z.string().nullable(),
    connectorId: z.int32(),
    connectorImplementation: z.string(),
    description: z.string().nullable(),
    dueDate: z.string(),
    fields: z.string().nullable(),
    groupName: z.string(),
    id: z.int32(),
    implementation: z.string(),
    isAvailable: z.boolean(),
    isCustom: z.boolean(),
    isSelfAuthorized: z.boolean(),
    name: z.string(),
    requiresDocument: z.boolean(),
    requiresPhone: z.boolean(),
    rules: z.array(RuleSchema).meta({ description: '' }),
    validator: ValidatorSchema,
  })
  .meta({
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
  })

export type PaymentSystemsResponse = z.infer<typeof PaymentSystemsResponseSchema>

export const PaymentsSchema = z
  .object({ href: z.string() })
  .meta({ examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/payments' }] })

export type Payments = z.infer<typeof PaymentsSchema>

export const PaymentsByTransactionResponseSchema = z
  .object({
    ConnectorResponses: z.string().nullable(),
    ShowConnectorResponses: z.boolean(),
    allowInstallments: z.boolean(),
    allowIssuer: z.boolean(),
    allowNotification: z.boolean(),
    connector: z.string(),
    connectorResponse: z.string().nullable(),
    currencyCode: z.string().nullable(),
    description: z.string().nullable(),
    fields: z.array(Fields1Schema).meta({ description: '' }),
    group: z.string(),
    id: z.string(),
    installments: z.int32(),
    installmentsInterestRate: z.int32(),
    installmentsValue: z.int32(),
    isAvailable: z.boolean(),
    isCustom: z.boolean(),
    merchantName: z.string().nullable(),
    paymentSystem: z.int32(),
    paymentSystemName: z.string(),
    provider: z.string().nullable(),
    referenceValue: z.int32(),
    returnCode: z.string().nullable(),
    returnMessage: z.string().nullable(),
    self: SelfSchema,
    sheets: z.string().nullable(),
    status: z.string(),
    tid: z.string().nullable(),
    value: z.int32(),
  })
  .meta({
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
  })

export type PaymentsByTransactionResponse = z.infer<typeof PaymentsByTransactionResponseSchema>

export const ReceivePaymentsResponseSchema = z
  .object({
    ConnectorResponses: z.string().nullable(),
    ShowConnectorResponses: z.boolean(),
    allowInstallments: z.boolean(),
    allowIssuer: z.boolean(),
    allowNotification: z.boolean(),
    connector: z.string(),
    connectorResponse: z.string().nullable(),
    currencyCode: z.string().nullable(),
    description: z.string().nullable(),
    fields: z.array(Fields1Schema).meta({ description: '' }),
    group: z.string(),
    id: z.string(),
    installments: z.int32(),
    installmentsInterestRate: z.int32(),
    installmentsValue: z.int32(),
    isAvailable: z.boolean(),
    isCustom: z.boolean(),
    merchantName: z.string().nullable(),
    paymentSystem: z.int32(),
    paymentSystemName: z.string(),
    provider: z.string().nullable(),
    referenceValue: z.int32(),
    returnCode: z.string().nullable(),
    returnMessage: z.string().nullable(),
    self: SelfSchema,
    sheets: z.string().nullable(),
    status: z.string(),
    tid: z.string().nullable(),
    value: z.int32(),
  })
  .meta({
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
  })

export type ReceivePaymentsResponse = z.infer<typeof ReceivePaymentsResponseSchema>

export const RefundsSchema = z
  .object({ href: z.string() })
  .meta({ examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/refunds' }] })

export type Refunds = z.infer<typeof RefundsSchema>

export const RefundthetransactionRequestSchema = z
  .object({
    minicart: z
      .object({
        freight: z.int32().exactOptional(),
        items: z.array(z.any()).exactOptional(),
        tax: z.int32().exactOptional(),
      })
      .default({})
      .meta({
        description:
          'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
      })
      .exactOptional(),
    value: z.int32().meta({ description: 'Value of the purchase.' }),
  })
  .default({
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
  })

export type RefundthetransactionRequest = z.infer<typeof RefundthetransactionRequestSchema>

export const RequestSchema = z
  .object({ date: z.string(), id: z.string(), value: z.int32() })
  .meta({
    examples: [
      { date: '2018-06-05T13:08:22', id: 'AFB933448FFD4867BF82BCC7026A082C', value: 4499000 },
    ],
  })

export type Request = z.infer<typeof RequestSchema>

export const RuleByIdRequestSchema = z
  .object({
    antifraud: Antifraud1Schema,
    beginDate: z.string(),
    condition: z.string().nullable(),
    connector: ConnectorSchema,
    country: z.string().nullable(),
    dateIntervals: z.string().nullable(),
    enabled: z.boolean(),
    endDate: z.string(),
    id: z.string(),
    installmentOptions: InstallmentOptionsSchema,
    isDefault: z.string().nullable(),
    isSelfAuthorized: z.string().nullable(),
    issuer: IssuerSchema,
    multiMerchantList: z.string().nullable(),
    name: z.string(),
    paymentSystem: PaymentSystemSchema,
    salesChannels: z.array(SalesChannelSchema).meta({ description: '' }),
  })
  .meta({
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
  })

export type RuleByIdRequest = z.infer<typeof RuleByIdRequestSchema>

export const SettleResponseSchema = z
  .object({
    cancelledValue: z.int32(),
    connectorRefundedValue: z.int32(),
    message: z.string().nullable(),
    processingDate: z.string(),
    refundedToken: z.string().nullable(),
    refundedValue: z.int32(),
    status: z.int32(),
    statusDetail: z.string(),
    token: z.string(),
  })
  .meta({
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
  })

export type SettleResponse = z.infer<typeof SettleResponseSchema>

export const SettlementsSchema = z
  .object({ href: z.string() })
  .meta({
    examples: [{ href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/settlements' }],
  })

export type Settlements = z.infer<typeof SettlementsSchema>

export const SettlethetransactionRequestSchema = z
  .object({ value: z.int32() })
  .meta({ examples: [{ value: 100 }] })

export type SettlethetransactionRequest = z.infer<typeof SettlethetransactionRequestSchema>

export const StartTransactionResponseSchema = z
  .object({
    acceptHeader: z.string().nullable(),
    antifraudAffiliationId: z.string().nullable(),
    antifraudTid: z.string().nullable(),
    authorizationDate: z.string().nullable(),
    authorizationToken: z.string().nullable(),
    buyer: z.string().nullable(),
    cancelationDate: z.string().nullable(),
    cancelationToken: z.string().nullable(),
    cancellations: CancellationsSchema,
    channel: z.string(),
    commitmentDate: z.string().nullable(),
    commitmentToken: z.string().nullable(),
    fields: z.array(FieldSchema).meta({ description: '' }),
    id: z.string(),
    interactions: InteractionsSchema,
    ipAddress: z.string().nullable(),
    markedForRecurrence: z.boolean(),
    owner: z.string(),
    payments: PaymentsSchema,
    receiverUri: z.string(),
    referenceKey: z.string(),
    refundingDate: z.string().nullable(),
    refundingToken: z.string().nullable(),
    refunds: RefundsSchema,
    salesChannel: z.string(),
    settlements: SettlementsSchema,
    softDescriptor: z.string().nullable(),
    startDate: z.string(),
    status: z.string(),
    timeoutStatus: z.int32(),
    totalRefunds: z.number(),
    transactionId: z.string(),
    urn: z.string().nullable(),
    userAgent: z.string().nullable(),
    value: z.int32(),
  })
  .meta({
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
  })

export type StartTransactionResponse = z.infer<typeof StartTransactionResponseSchema>

export const TransactionDetailsResponseSchema = z
  .object({
    acceptHeader: z.string(),
    antifraudAffiliationId: z.string().nullable(),
    antifraudTid: z.string().nullable(),
    authorizationDate: z.string().nullable(),
    authorizationToken: z.string().nullable(),
    buyer: z.string().nullable(),
    cancelationDate: z.string().nullable(),
    cancelationToken: z.string().nullable(),
    cancellations: CancellationsSchema,
    channel: z.string(),
    commitmentDate: z.string().nullable(),
    commitmentToken: z.string().nullable(),
    fields: z.array(Fields1Schema).meta({ description: '' }),
    id: z.string(),
    interactions: InteractionsSchema,
    ipAddress: z.string(),
    markedForRecurrence: z.boolean(),
    owner: z.string(),
    payments: PaymentsSchema,
    receiverUri: z.string().nullable(),
    referenceKey: z.string(),
    refundingDate: z.string().nullable(),
    refundingToken: z.string().nullable(),
    refunds: RefundsSchema,
    salesChannel: z.string(),
    settlements: SettlementsSchema,
    softDescriptor: z.string().nullable(),
    startDate: z.string(),
    status: z.string(),
    timeoutStatus: z.int32(),
    totalRefunds: z.number(),
    transactionId: z.string(),
    urn: z.string().nullable(),
    userAgent: z.string(),
    value: z.int32(),
  })
  .meta({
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
  })

export type TransactionDetailsResponse = z.infer<typeof TransactionDetailsResponseSchema>

export const TransactionSettlementDetailsSchema = z
  .object({
    actions: z.array(ActionSchema).meta({ description: '' }),
    requests: z.array(RequestSchema).meta({ description: '' }),
  })
  .meta({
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
  })

export type TransactionSettlementDetails = z.infer<typeof TransactionSettlementDetailsSchema>

export const UpdateAffiliationRequestSchema = z
  .object({
    configuration: z.array(ConfigurationSchema).meta({ description: '' }),
    id: z.string(),
    implementation: z.string(),
    isConfigured: z.boolean(),
    isdelivered: z.boolean(),
    name: z.string(),
  })
  .meta({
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
  })

export type UpdateAffiliationRequest = z.infer<typeof UpdateAffiliationRequestSchema>

export const ValidRequestSchema = z
  .object({ installments: z.array(InstallmentSchema).meta({ description: '' }), value: z.number() })
  .meta({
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
  })

export type ValidRequest = z.infer<typeof ValidRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiPubTransactionsTransactionIdPaymentsHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  query: z.object({ orderId: z.string().meta({ examples: ['{{orderId}}'] }) }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.array(_2SendPaymentsPublicRequestSchema).meta({ description: '' }),
})

export const getApiPvtAffiliationsHandler = defineHandler({
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const postApiPvtAffiliationsHandler = defineHandler({
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  json: InsertAffiliationRequestSchema,
})

export const getApiPvtAffiliationsAffiliationIdHandler = defineHandler({
  param: z.object({
    affiliationId: z.string().meta({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
  }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const putApiPvtAffiliationsAffiliationIdHandler = defineHandler({
  param: z.object({
    affiliationId: z.string().meta({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
  }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: UpdateAffiliationRequestSchema,
})

export const getApiPvtInstallmentsHandler = defineHandler({
  query: z.object({
    'request.value': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [10] }),
    'request.salesChannel': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    'request.paymentDetails[0].id': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [2] })
      .exactOptional(),
    'request.paymentDetails[0].value': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [10] })
      .exactOptional(),
    'request.paymentDetails[0].bin': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [411111] })
      .exactOptional(),
  }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getApiPvtMerchantsPaymentSystemsHandler = defineHandler({
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const getApiPvtRulesHandler = defineHandler({
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const postApiPvtRulesHandler = defineHandler({
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: InsertRuleRequestSchema,
})

export const getApiPvtRulesRuleIdHandler = defineHandler({
  param: z.object({ ruleId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const putApiPvtRulesRuleIdHandler = defineHandler({
  param: z.object({ ruleId: z.string() }),
  header: z.object({
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
  }),
  json: RuleByIdRequestSchema,
})

export const deleteApiPvtRulesRuleIdHandler = defineHandler({
  param: z.object({ ruleId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const postApiPvtTransactionsHandler = defineHandler({
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: _1CreateanewtransactionRequestSchema,
})

export const getApiPvtTransactionsTransactionIdHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const postApiPvtTransactionsTransactionIdAdditionalDataHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: z
    .object({
      name: z
        .string()
        .meta({ description: 'Type of data that will be added to the transaction.' })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'Data to be added to the transaction.' })
        .exactOptional(),
    })
    .meta({ description: '' }),
})

export const postApiPvtTransactionsTransactionIdAuthorizationRequestHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: _4DoauthorizationRequestSchema,
})

export const postApiPvtTransactionsTransactionIdCancellationRequestHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: CancelthetransactionRequestSchema,
})

export const postApiPvtTransactionsTransactionIdPaymentsHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: z.array(_2SendPaymentsWithSavedCreditCardRequestSchema).meta({ description: '' }),
})

export const getApiPvtTransactionsTransactionIdPaymentsPaymentIdHandler = defineHandler({
  param: z.object({ transactionId: z.string(), paymentId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
})

export const postApiPvtTransactionsTransactionIdRefundingRequestHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: RefundthetransactionRequestSchema,
})

export const postApiPvtTransactionsTransactionIdSettlementRequestHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
  }),
  json: SettlethetransactionRequestSchema,
  response: SettleResponseSchema,
})

export const getApiPvtTransactionsTransactionIdSettlementsHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  header: z.object({
    'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
    'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
    'content-type': z.string().meta({ examples: ['application/json'] }),
    accept: z.string().meta({ examples: ['application/json'] }),
  }),
  response: TransactionSettlementDetailsSchema,
})
