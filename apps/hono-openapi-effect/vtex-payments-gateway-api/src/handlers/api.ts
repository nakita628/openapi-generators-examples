import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  _1CreateanewtransactionRequestSchema,
  _2SendPaymentsPublicRequestSchema,
  _2SendPaymentsWithSavedCreditCardRequestSchema,
  _4DoauthorizationRequestSchema,
  CancelthetransactionRequestSchema,
  InsertAffiliationRequestSchema,
  InsertRuleRequestSchema,
  InvalidRequestValueSchema,
  PaymentDetailsResponseSchema,
  PaymentSystemsResponseSchema,
  RefundthetransactionRequestSchema,
  RuleByIdRequestSchema,
  SettleResponseSchema,
  SettlethetransactionRequestSchema,
  StartTransactionResponseSchema,
  TransactionDetailsResponseSchema,
  TransactionSettlementDetailsSchema,
  UpdateAffiliationRequestSchema,
  ValidRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/pub/transactions/:transactionId/payments',
    describeRoute({
      deprecated: false,
      description:
        'The second step to create a new transaction. Here, you have the option to send the data in three diferent ways: doing a private request, a public request or a private request that uses a saved Credit Card. ',
      operationId: '2.SendPaymentsPublic',
      responses: { '200': { description: '', headers: {} } },
      summary: '2.1 Send Payments Information Public',
      tags: ['Transaction Process'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orderId: Schema.String.annotate({ jsonSchemaExamples: ['{{orderId}}'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(_2SendPaymentsPublicRequestSchema).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations',
    describeRoute({
      deprecated: false,
      description: 'Returns all affiliations that your provider can handle.',
      operationId: 'Affiliations',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Affiliations',
      tags: ['Configuration'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/affiliations',
    describeRoute({
      deprecated: false,
      description: 'Creates a new affiliation and returns a successful response.',
      operationId: 'InsertAffiliation',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Insert Affiliation',
      tags: ['Configuration'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(InsertAffiliationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations/:affiliationId',
    describeRoute({
      deprecated: false,
      description:
        'Returns associated data for the specified affiliation Id, like name and implementation, for example.',
      operationId: 'AffiliationById',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Affiliation By Id',
      tags: ['Configuration'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affiliationId: Schema.String.annotate({
            jsonSchemaExamples: ['e046d326-5421-45ab-95ae-f13d37f260b5'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/affiliations/:affiliationId',
    describeRoute({
      deprecated: false,
      description: 'Returns all affiliations.',
      operationId: 'UpdateAffiliation',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Update Affiliation',
      tags: ['Configuration'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affiliationId: Schema.String.annotate({
            jsonSchemaExamples: ['e046d326-5421-45ab-95ae-f13d37f260b5'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAffiliationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/installments',
    describeRoute({
      deprecated: false,
      description: 'Returns the best installment options according to the informed params.',
      operationId: 'Installmentsoptions',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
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
              schema: resolver(Schema.toStandardSchemaV1(ValidRequestSchema)),
            },
          },
          description: '',
          headers: {
            'Cache-Control': {
              content: {
                'text/plain': { example: 'public, max-age=900', schema: { type: 'string' } },
              },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '5453', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 19:55:36 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/8.0', schema: { type: 'string' } },
              },
            },
            'X-Accel-Expires': {
              content: { 'text/plain': { example: '900', schema: { type: 'string' } } },
            },
            'X-AspNet-Version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'X-Powered-By': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '72eaea00-61de-49f5-b581-34ac294e317a',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                error: { code: '1', exception: null, message: 'Value must be greater than Zero' },
              },
              schema: resolver(Schema.toStandardSchemaV1(InvalidRequestValueSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Installments options',
      tags: ['Installments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/merchants/payment-systems',
    describeRoute({
      deprecated: false,
      description:
        'Returns enabled payment methods, like visa, master, bankissueinvoice that are shown for the final user and enabled to receive payment.',
      operationId: 'AvailablePaymentMethods',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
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
                {
                  affiliationId: null,
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: true,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.MercadoPagoConnector',
                  description: null,
                  dueDate: '2016-04-23T02:52:03.7360354Z',
                  fields: null,
                  groupName: 'MercadoPago',
                  id: 18,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.MercadoPagoPayment',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Mercado Pago',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.MercadoPagoConnector',
                      id: '8a455c9f-fa4e-40c6-b68d-cb91eeee4c87',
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
                {
                  affiliationId: null,
                  allowCommercialCondition: true,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: true,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.BraspagConnector',
                  description: null,
                  dueDate: '2016-04-18T02:52:03.7516359Z',
                  fields: null,
                  groupName: 'creditCard',
                  id: 8,
                  implementation: 'Vtex.PaymentGateway.CreditCard.Hipercard',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Hipercard',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.BraspagConnector',
                      id: 'dbf01be3-e701-4791-a2f0-9ce7f2540d5f',
                    },
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                      id: 'bd44b35b-11e1-4684-8a42-db8ca4215b99',
                    },
                  ],
                  validator: {
                    cardCodeMask: '999',
                    cardCodeRegex: '^[0-9]{3}$',
                    mask: '9999999999999999999',
                    regex: '^606282|^3841(?:[0|4|6]{1})0',
                    useBillingAddress: true,
                    useCardHolderName: true,
                    useCvv: true,
                    useExpirationDate: true,
                    validCardLengths: null,
                    weights: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 1, 1, 1],
                  },
                },
                {
                  affiliationId: null,
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: false,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: true,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation:
                    'Vtex.PaymentGateway.Connectors.BankIssuedInvoiceBBConnector',
                  description: null,
                  dueDate: '2016-04-20T23:59:59.999Z',
                  fields: null,
                  groupName: 'bankInvoice',
                  id: 6,
                  implementation: 'Vtex.PaymentGateway.BankIssuedInvoice.BankIssuedInvoicePayment',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Boleto Bancário',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.BankIssuedInvoiceBBConnector',
                      id: 'c1ab4c11-5da3-41a5-9933-73639ce69cdf',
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
                  connectorImplementation:
                    'Vtex.PaymentGateway.Connectors.VtexGiftCardHub.VtexGiftCardHubConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:03.7516359Z',
                  fields: null,
                  groupName: 'giftCard',
                  id: 16,
                  implementation: 'Vtex.PaymentGateway.GiftCard.VtexGiftCard',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Vale',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.VtexGiftCardHub.VtexGiftCardHubConnector',
                      id: 'fb238965-9f24-45c1-8f85-3aae93d3f752',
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
                {
                  affiliationId: null,
                  allowCommercialCondition: true,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: true,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.MundipaggConnector',
                  description: null,
                  dueDate: '2016-04-18T02:52:03.767237Z',
                  fields: null,
                  groupName: 'creditCard',
                  id: 9,
                  implementation: 'Vtex.PaymentGateway.CreditCard.Elo',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Elo',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.MundipaggConnector',
                      id: 'c6ddf433-a516-4aa7-abb6-bda70d5243b2',
                    },
                  ],
                  validator: {
                    cardCodeMask: '999',
                    cardCodeRegex: '^[0-9]{3}$',
                    mask: '9999 9999 9999 9999',
                    regex:
                      '^((((438935)|(509048)|(509049)|(509067)|(509069)|(509050)|(509074)|(509068)|(509040)|(509045)|(509051)|(509046)|(509066)|(509047)|(509042)|(509052)|(509043)|(509064)|(509040)|(636368)|(636368)|(504175)|(451416)|(636297))\\d{0,10})|((5067)|(4576)|(4011))\\d{0,12})$',
                    useBillingAddress: true,
                    useCardHolderName: true,
                    useCvv: true,
                    useExpirationDate: true,
                    validCardLengths: null,
                    weights: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2],
                  },
                },
                {
                  affiliationId: null,
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: true,
                  allowInstallments: false,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation:
                    'Vtex.PaymentGateway.Connectors.SafetyPay.SafetyPayConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:03.767237Z',
                  fields: null,
                  groupName: 'safetypay',
                  id: 38,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.SafetypayPayment',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Safetypay',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.SafetyPay.SafetyPayConnector',
                      id: 'd6027c18-4801-4ef9-b6f2-ca2163be8a32',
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
                {
                  affiliationId: null,
                  allowCommercialCondition: true,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: true,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation:
                    'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                  description: null,
                  dueDate: '2016-04-18T02:52:03.767237Z',
                  fields: null,
                  groupName: 'creditCard',
                  id: 4,
                  implementation: 'Vtex.PaymentGateway.CreditCard.Mastercard',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Mastercard',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                      id: '3180c470-5b2a-4fd2-b063-f28a19c79e8c',
                    },
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.TestConnector',
                      id: 'a4472931-4508-4376-ba5a-11dac634b397',
                    },
                  ],
                  validator: {
                    cardCodeMask: '999',
                    cardCodeRegex: '^[0-9]{3}$',
                    mask: '9999 9999 9999 9999',
                    regex:
                      '^5(1(0(0(0([0-9])|[1-9][0-9])|[1-9][0-9]{0})|[1-9][0-9]{0})|3(0(4(0([0-9]))|[0-3][0-9]{0}))|2[0-9]{0})|^5(3(0(4(2([0-9])|[3-9][0-9])|[5-9][0-9]{0})|[1-9][0-9]{0})|5(9(9(9([0-9])|[0-8][0-9])|[0-8][0-9]{0})|[0-8][0-9]{0})|4[0-9]{0})',
                    useBillingAddress: true,
                    useCardHolderName: true,
                    useCvv: true,
                    useExpirationDate: true,
                    validCardLengths: null,
                    weights: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2],
                  },
                },
                {
                  affiliationId: null,
                  allowCommercialCondition: true,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: true,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation:
                    'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                  description: null,
                  dueDate: '2016-04-18T02:52:03.767237Z',
                  fields: null,
                  groupName: 'creditCard',
                  id: 2,
                  implementation: 'Vtex.PaymentGateway.CreditCard.Visa',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Visa',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                      id: '06137299-ed94-4db2-a7e0-0cbfa7602e42',
                    },
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.RedecardConnector',
                      id: 'a944ceb5-a43d-4b90-b625-5bde2b4db5b8',
                    },
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.PagSeguroDirect.PagSeguroConnector',
                      id: 'c132f93f-c9e3-402b-b161-89c8fb7f0651',
                    },
                  ],
                  validator: {
                    cardCodeMask: '999',
                    cardCodeRegex: '^[0-9]{3}$',
                    mask: '9999 9999 9999 9999',
                    regex: '^4',
                    useBillingAddress: true,
                    useCardHolderName: true,
                    useCvv: true,
                    useExpirationDate: true,
                    validCardLengths: null,
                    weights: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2],
                  },
                },
                {
                  affiliationId: null,
                  allowCommercialCondition: true,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: true,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation:
                    'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                  description: null,
                  dueDate: '2016-04-18T02:52:03.767237Z',
                  fields: null,
                  groupName: 'creditCard',
                  id: 3,
                  implementation: 'Vtex.PaymentGateway.CreditCard.Diners',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Diners',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                      id: 'a2c6087d-9efd-40a6-a573-a13cd7ec69ce',
                    },
                  ],
                  validator: {
                    cardCodeMask: '999',
                    cardCodeRegex: '^[0-9]{3}$',
                    mask: '9999 999999 9999',
                    regex: '^3(0[0-5]|[68][0-9])[0-9]{11}$',
                    useBillingAddress: true,
                    useCardHolderName: true,
                    useCvv: true,
                    useExpirationDate: true,
                    validCardLengths: null,
                    weights: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2],
                  },
                },
                {
                  affiliationId: null,
                  allowCommercialCondition: true,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: true,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation:
                    'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                  description: null,
                  dueDate: '2016-04-18T02:52:03.7828384Z',
                  fields: null,
                  groupName: 'creditCard',
                  id: 7,
                  implementation: 'Vtex.PaymentGateway.CreditCard.Aura',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Aura',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.CieloConnector',
                      id: '519046a1-36f2-45d8-852a-610fc1847b30',
                    },
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.MundipaggConnector',
                      id: '5f41dd10-a338-4e43-8b56-ec72408ff731',
                    },
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                      id: '420f9a00-dcfe-410d-b51f-5bf8461d2326',
                    },
                  ],
                  validator: {
                    cardCodeMask: '999',
                    cardCodeRegex: '^[0-9]{3}$',
                    mask: '9999999999999999999',
                    regex: '^50[0-9]{17}$',
                    useBillingAddress: true,
                    useCardHolderName: true,
                    useCvv: true,
                    useExpirationDate: true,
                    validCardLengths: null,
                    weights: [],
                  },
                },
                {
                  affiliationId: null,
                  allowCommercialCondition: true,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: true,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation:
                    'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                  description: null,
                  dueDate: '2016-04-18T02:52:03.7828384Z',
                  fields: null,
                  groupName: 'creditCard',
                  id: 33,
                  implementation: 'Vtex.PaymentGateway.CreditCard.Cabal',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'Cabal',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                      id: 'e243df96-cf1b-4d26-9a3a-de7a02feb657',
                    },
                  ],
                  validator: {
                    cardCodeMask: '999',
                    cardCodeRegex: '^[0-9]{3}$',
                    mask: '9999 9999 9999 9999',
                    regex:
                      '6(0(4(2(0([1-9])|1([0-9])))))|6(0(3(5(2(2)))))|5(8(9(6(5(7)))))|6(0(4(2(2([1-9])|[3-9][0-9])|4(0(0))|3[0-9]{0})))',
                    useBillingAddress: true,
                    useCardHolderName: true,
                    useCvv: true,
                    useExpirationDate: true,
                    validCardLengths: null,
                    weights: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2],
                  },
                },
                {
                  affiliationId: null,
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: true,
                  allowInstallments: false,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation:
                    'Vtex.PaymentGateway.Connectors.PagSeguro.PagSeguroConnector',
                  description: null,
                  dueDate: '2016-04-22T02:52:03.7828384Z',
                  fields: null,
                  groupName: 'pagSeguro',
                  id: 26,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagSeguroPayment',
                  isAvailable: true,
                  isCustom: false,
                  isSelfAuthorized: false,
                  name: 'PagSeguro',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation:
                        'Vtex.PaymentGateway.Connectors.PagSeguro.PagSeguroConnector',
                      id: '9bdd6af3-6edd-4df8-8ba4-3b8f7b953bea',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430004,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'RedPagos (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430014,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'Abitab (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430201,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'VISA (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430202,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'MASTER (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430203,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'OCA (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430208,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'DINERS (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430210,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'LIDER (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430220,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'VISA BROU (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430222,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'VISA MAS BROU (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430230,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'VISA SANTANDER (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.406849Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430231,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'MASTER SANTANDER (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
                {
                  affiliationId: '49de1a21-ca32-4e66-855c-59ddfae31995',
                  allowCommercialCondition: false,
                  allowCommercialPolicy: true,
                  allowCountry: false,
                  allowInstallments: true,
                  allowIssuer: false,
                  allowMultiple: true,
                  allowNotification: false,
                  allowPeriod: true,
                  antifraudConnectorImplementation: null,
                  connectorId: 0,
                  connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                  description: null,
                  dueDate: '2016-04-16T02:52:04.4224366Z',
                  fields: null,
                  groupName: 'PagosWeb',
                  id: 430232,
                  implementation: 'Vtex.PaymentGateway.RedirectPayments.PagosWebPayment',
                  isAvailable: true,
                  isCustom: true,
                  isSelfAuthorized: false,
                  name: 'VISA SANTANDER HIPER (PagosWeb) ',
                  requiresDocument: false,
                  requiresPhone: false,
                  rules: [
                    {
                      antifraudImplementation: null,
                      connectorImplementation: 'Vtex.PaymentGateway.Connectors.PagosWebConnector',
                      id: '22974080-1b2e-4ed2-a526-6d036179d50e',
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PaymentSystemsResponseSchema)),
              ),
            },
          },
          description: '',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '28362', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 02:52:04 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/8.0', schema: { type: 'string' } },
              },
            },
            'X-AspNet-Version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'X-Powered-By': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '8641c8ee-23a9-4405-88df-bd912d546df1',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Available Payment Methods',
      tags: ['Configuration'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules',
    describeRoute({
      deprecated: false,
      description: 'Returns all rules conditions your provider can handle.',
      operationId: 'Rules',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Rules',
      tags: ['Configuration'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/rules',
    describeRoute({
      deprecated: false,
      description: 'Creates a new rule and returns a successful response.',
      operationId: 'InsertRule',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Insert Rule',
      tags: ['Configuration'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(InsertRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules/:ruleId',
    describeRoute({
      deprecated: false,
      description: 'Returns rule by specified RuleId.',
      operationId: 'RuleById',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Rule By Id',
      tags: ['Configuration'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/rules/:ruleId',
    describeRoute({
      deprecated: false,
      description: 'Update Rule.',
      operationId: 'PutRuleById',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Rule By Id',
      tags: ['Configuration'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(RuleByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pvt/rules/:ruleId',
    describeRoute({
      deprecated: false,
      description: 'Deletes rules by specified Id.',
      operationId: 'Rule',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Delete Rule',
      tags: ['Configuration'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions',
    describeRoute({
      deprecated: false,
      description: 'This request is the first step to create a new transaction.',
      operationId: '1.Createanewtransaction',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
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
                interactions: {
                  href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/interactions',
                },
                ipAddress: null,
                markedForRecurrence: false,
                owner: 'vtexappkey-appvtex',
                payments: {
                  href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/payments',
                },
                receiverUri:
                  'https://gatewayqa.vtexpayments.com.br/split/85A3A4B536E64C108FB941CC3CF5A9A1/payments',
                referenceKey: '1234567',
                refundingDate: null,
                refundingToken: null,
                refunds: { href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/refunds' },
                salesChannel: '1',
                settlements: {
                  href: '/api/pvt/transactions/85A3A4B536E64C108FB941CC3CF5A9A1/settlements',
                },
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
              schema: resolver(Schema.toStandardSchemaV1(StartTransactionResponseSchema)),
            },
          },
          description: '',
          headers: {
            'Access-Control-Allow-Credentials': {
              content: { 'text/plain': { example: 'true', schema: { type: 'string' } } },
            },
            'Access-Control-Allow-Origin': {
              content: {
                'text/plain': {
                  example: 'chrome-extension://aicmkgpgakddgnaphhhpliifpcfhicfo',
                  schema: { type: 'string' },
                },
              },
            },
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '1348', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 02:52:25 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/8.0', schema: { type: 'string' } },
              },
            },
            'X-AspNet-Version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'X-Powered-By': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '7c30580a-88a0-4149-8a63-3b3a72ea92f9',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: '1. Starts a new transaction',
      tags: ['Transaction Process'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(_1CreateanewtransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId',
    describeRoute({
      deprecated: false,
      description:
        'Returns associated data for the specified transaction id, like value and status, for exemple.',
      operationId: 'TransactionDetails',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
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
                interactions: {
                  href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/interactions',
                },
                ipAddress: '10.0.4.12',
                markedForRecurrence: true,
                owner: 'vtexappkey-appvtex',
                payments: {
                  href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/payments',
                },
                receiverUri: null,
                referenceKey: '1234567',
                refundingDate: null,
                refundingToken: null,
                refunds: { href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/refunds' },
                salesChannel: '1',
                settlements: {
                  href: '/api/pvt/transactions/A3BDE325F76B4B758B398D900DF06150/settlements',
                },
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
              schema: resolver(Schema.toStandardSchemaV1(TransactionDetailsResponseSchema)),
            },
          },
          description: '',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '3326', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 02:51:28 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/8.0', schema: { type: 'string' } },
              },
            },
            'X-AspNet-Version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'X-Powered-By': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '411c3fc9-e504-47d4-a0ee-6b88fb95f129',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Transaction Details',
      tags: ['Transaction Process'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/additional-data',
    describeRoute({
      deprecated: false,
      description:
        'The third step to create a new transaction. It will send the additional related data to the transaction, like billig and shipping adress.',
      operationId: '3.SendAdditionalData',
      responses: { '200': { content: {}, description: 'OK', headers: {} } },
      summary: '3. Send Additional Data',
      tags: ['Transaction Process'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/authorization-request',
    describeRoute({
      deprecated: false,
      description:
        'The fouth and last step to create a new transaction. It will authorized the new transction creation acorrdint to the data previously informed in the latests requests.',
      operationId: '4.Doauthorization',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Do authorization',
      tags: ['Transaction Process'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(_4DoauthorizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/cancellation-request',
    describeRoute({
      deprecated: false,
      description: "Cancel's transaction that was previously approved, but not settled.",
      operationId: 'Cancelthetransaction',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Cancel the transaction',
      tags: ['Transaction Flow'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(CancelthetransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/payments',
    describeRoute({
      deprecated: false,
      description:
        'The second step to create a new transaction. Here, you have the option to send the data in three diferent ways: doing a private request, a public request or a private request that uses a saved Credit Card.',
      operationId: '2.SendPaymentsWithSavedCreditCard',
      responses: { '200': { description: '', headers: {} } },
      summary: '2.2 Send Payments With Saved Credit Card',
      tags: ['Transaction Process'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(_2SendPaymentsWithSavedCreditCardRequestSchema).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/payments/:paymentId',
    describeRoute({
      deprecated: false,
      description: 'Returns associated information details for the specified payment id.',
      operationId: 'PaymentDetails',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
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
                  {
                    name: 'connector',
                    value: 'Vtex.PaymentGateway.Connectors.ERedeV2.ERedeV2Connector',
                  },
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
              schema: resolver(Schema.toStandardSchemaV1(PaymentDetailsResponseSchema)),
            },
          },
          description: '',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '1227', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 02:51:48 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/8.0', schema: { type: 'string' } },
              },
            },
            'X-AspNet-Version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'X-Powered-By': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '5f19331b-23f0-444b-a210-49847c50f898',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Payment Details',
      tags: ['Transaction Process'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ transactionId: Schema.String, paymentId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/refunding-request',
    describeRoute({
      deprecated: false,
      description: "Refunds transaction's value that was previously settled.",
      operationId: 'Refundthetransaction',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Refund the transaction',
      tags: ['Transaction Flow'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(RefundthetransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/settlement-request',
    describeRoute({
      deprecated: false,
      description: "Settles transaction's value.",
      operationId: 'Settlethetransaction',
      responses: {
        '200': {
          content: {
            'application/json': {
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
              schema: resolver(Schema.toStandardSchemaV1(SettleResponseSchema)),
            },
          },
          description: '',
          headers: {
            'access-control-allow-credentials': {
              content: { 'text/plain': { example: 'true', schema: { type: 'string' } } },
            },
            'access-control-allow-origin': {
              content: {
                'text/plain': {
                  example: 'chrome-extension://aicmkgpgakddgnaphhhpliifpcfhicfo',
                  schema: { type: 'string' },
                },
              },
            },
            'cache-control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'content-length': {
              content: { 'text/plain': { example: '230', schema: { type: 'string' } } },
            },
            'content-type': {
              content: {
                'text/plain': {
                  example: 'application/json; charset=utf-8',
                  schema: { type: 'string' },
                },
              },
            },
            date: {
              content: {
                'text/plain': {
                  example: 'Wed, 16 Aug 2017 17:40:59 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/8.0', schema: { type: 'string' } },
              },
            },
            'x-aspnet-version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'x-powered-by': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: 'e3b5660b-9773-40fe-a267-c616542a063a',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Settle the transaction',
      tags: ['Transaction Flow'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    validator('json', Schema.toStandardSchemaV1(SettlethetransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/settlements',
    describeRoute({
      deprecated: false,
      description: 'Returns associated settlements data for the specified transaction id.',
      operationId: 'TransactionSettlementDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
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
                  {
                    date: '2018-06-05T13:08:22',
                    id: 'AFB933448FFD4867BF82BCC7026A082C',
                    value: 4499000,
                  },
                ],
              },
              schema: resolver(Schema.toStandardSchemaV1(TransactionSettlementDetailsSchema)),
            },
          },
          description: '',
          headers: {
            'cache-control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'content-length': {
              content: { 'text/plain': { example: '384', schema: { type: 'string' } } },
            },
            'content-type': {
              content: {
                'text/plain': {
                  example: 'application/json; charset=utf-8',
                  schema: { type: 'string' },
                },
              },
            },
            date: {
              content: {
                'text/plain': {
                  example: 'Tue, 05 Jun 2018 14:52:17 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/10.0', schema: { type: 'string' } },
              },
            },
            'x-aspnet-version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'x-powered-by': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '53a30944-47e6-479f-a5ff-56d0fd7c1f1d',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Transaction Settlement  Details',
      tags: ['Transaction Process'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
